import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import path from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { io } from "socket.io-client";

const [sandbox, mode, output] = process.argv.slice(2);
const stages = { baseline: ["baseline","baseline"], candidate: ["candidate","candidate"], mutated: ["mutated","mutated"],
  oldProducer: ["baseline","candidate"], oldReader: ["candidate","baseline"] };
assert.ok(Object.hasOwn(stages, mode));
const project = "mdd-f07-rf13";
const docker = (...args) => execFileSync("docker", args, {encoding:"utf8", timeout:45_000}).trim();
const id = service => project + "-" + service + "-1";
const images = {};
for (const [service, port, image] of [
  ["rabbitmq",38772],["auth-postgres"],["inventory-postgres"],["servicio-autenticacion",38701],
  ["servicio-inventario",38703,"mdd-f07-inventory:" + stages[mode][0]],
  ["servicio-tiempo-real",38706,"mdd-f07-realtime:" + stages[mode][1]],
]) {
  const [c] = JSON.parse(docker("inspect", id(service)));
  assert.equal(c.Config.Labels["com.docker.compose.project"], project);
  assert.ok(c.State.Running);
  assert.deepEqual(Object.values(c.NetworkSettings.Ports).flatMap(x => x ?? []),
    port ? [{HostIp:"127.0.0.1", HostPort:String(port)}] : []);
  assert.ok(Object.keys(c.NetworkSettings.Networks).every(n => n.startsWith(project + "_")));
  assert.ok(c.Mounts.every(m => m.Type === "volume" && m.Name.startsWith(project + "_")));
  if (image) assert.equal(c.Image, docker("image","inspect","--format","{{.Id}}",image));
  images[service] = c.Image;
}
const env = Object.fromEntries(readFileSync(path.join(sandbox,".env.integration"),"utf8").trim().split(/\r?\n/)
  .map(s => [s.slice(0,s.indexOf("=")),s.slice(s.indexOf("=")+1)]));
const exchange = "departamental.events", dlx = exchange + ".dlx", key = "inventory.stock.changed.v1";
const queue = mode === "mutated" ? "realtime.inventory-stock-prueba.v1" : "realtime.inventory-stock.v1";
const tap = "f07.observer", dlq = queue + ".dlq";
const branchId = "b1000000-0000-4000-8000-000000000001", variantId = "da070000-0000-4000-8000-000000000001";
const correlationId = "rf13-f07-movement";
const results = {};
async function until(label, check) {
  const deadline = Date.now() + 60_000;
  do {
    const result = await check();
    if (result) return result;
    await delay(150);
  } while (Date.now() < deadline);
  throw Error("Tiempo agotado: " + label);
}
async function http(url, method, headers, body, status) {
  const res = await fetch(url, {method, headers:{"content-type":"application/json",...headers},
    body:body === undefined ? undefined : JSON.stringify(body), signal:AbortSignal.timeout(10_000)});
  assert.ok(status.includes(res.status), method + " " + new URL(url).pathname + " HTTP " + res.status);
  const text = await res.text();
  return {body:text ? JSON.parse(text) : null, headers:res.headers};
}
const api = async (endpoint, method = "GET", body, status = [200,201,204]) => (await http(
  "http://127.0.0.1:38772/api/" + endpoint, method,
  {authorization:"Basic " + Buffer.from("departamental:" + env.RABBITMQ_PASSWORD).toString("base64")}, body, status)).body;
const take = q => api("queues/%2F/" + q + "/get","POST",{count:1,ackmode:"ack_requeue_false",encoding:"auto",truncate:10000});
const one = q => until("message " + q, async () => (await take(q))[0]);
async function topology() {
  const queues = await api("queues/%2F");
  assert.deepEqual(queues.filter(q => q.name.startsWith("realtime.inventory-stock")).map(q => q.name).sort(),[queue,dlq]);
  const inspected = [];
  for (const [name,source,args] of [[queue,exchange,{"x-dead-letter-exchange":dlx}],[dlq,dlx,{}]]) {
    const q = await api("queues/%2F/" + name);
    assert.equal(q.durable,true);
    assert.deepEqual(q.arguments,{...args,"x-queue-type":"classic"});
    const x = await api("exchanges/%2F/" + source);
    assert.deepEqual([x.type,x.durable],["topic",true]);
    const bindings = await api("bindings/%2F/e/" + source + "/q/" + name);
    assert.deepEqual(bindings.map(b => [b.source,b.destination,b.routing_key,b.arguments]),[[source,name,key,{}]]);
    inspected.push({queue:name,durable:q.durable,arguments:q.arguments,exchange:source,type:x.type,exchangeDurable:x.durable,routingKey:key});
  }
  const consumer = await until("consumer acknowledged mode",async () => (await api("consumers/%2F")).find(c => c.queue.name === queue));
  assert.equal(consumer.ack_required,true);
  return {bindings:inspected,ackRequired:consumer.ack_required};
}
async function login(role) {
  const res = await http("http://127.0.0.1:38701/auth/login","POST",{},{
    email:role.toLowerCase()+"@departamental.local",password:env["SEED_"+role+"_PASSWORD"]},[200]);
  assert.equal(typeof res.body.accessToken,"string");
  return res.body.accessToken;
}
const sockets = [];
async function client(token, denied = false, origin = env.CORS_ALLOWED_ORIGIN) {
  const socket = io("http://127.0.0.1:38706",{path:"/realtime/socket.io",transports:["websocket"],autoConnect:false,
    forceNew:true,reconnection:false,timeout:5000,extraHeaders:{Origin:origin,...(token ? {Cookie:"departamental_access="+token} : {})}});
  sockets.push(socket);
  const events = [];
  socket.on("stock.updated", e => events.push(e));
  await new Promise((resolve,reject) => {
    socket.once("connect", () => denied ? reject(Error("Acceso inesperado")) : resolve());
    socket.once("connect_error", err => denied && err.message === "UNAUTHORIZED" ? resolve() : reject(err));
    socket.connect();
  });
  return {socket,events};
}
function checkStock(stock, data) {
  const {branchName,branchId,...flat} = data;
  assert.deepEqual(stock.branch,{id:branchId,name:branchName});
  for (const [field,value] of Object.entries(flat)) assert.equal(stock[field],value,field);
}
function sql(query) {
  const result = docker("exec",id("inventory-postgres"),"psql","-XAtq","-v","ON_ERROR_STOP=1","-U","inventory_service","-d","inventory_service","-c",query);
  return result ? JSON.parse(result) : null;
}
const stockRow = () => sql("SELECT json_build_array(s.on_hand,s.reserved,s.revision,m.type,m.quantity,m.correlation_id) FROM inventory_stock s JOIN inventory_movements m ON m.stock_id=s.id WHERE s.variant_id='"+variantId+"'");
const outbox = () => sql("SELECT row_to_json(e) FROM inventory_outbox_events e WHERE e.correlation_id='"+correlationId+"'");
const publish = async (event, route = key) => (await api("exchanges/%2F/"+exchange+"/publish","POST",{
  properties:{delivery_mode:2},routing_key:route,payload:JSON.stringify(event),payload_encoding:"string"})).routed;
const broker = command => docker("exec",id("rabbitmq"),"rabbitmqctl",command);
const uuid = /^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/;
const iso = text => assert.equal(new Date(text).toISOString(),text);
try {
  results.topology = await topology();
  await api("queues/%2F/"+tap,"PUT",{durable:true,auto_delete:false,arguments:{}});
  await api("bindings/%2F/e/"+exchange+"/q/"+tap,"POST",{routing_key:key,arguments:{}});
  const admin = await login("ADMIN"), employee = await login("EMPLOYEE");
  const a = await client(admin), e = await client(employee);
  await client(await login("CUSTOMER"),true);
  await client(null,true);
  results.access = {ADMIN:"connect",EMPLOYEE:"connect",CUSTOMER:"UNAUTHORIZED",anonymous:"UNAUTHORIZED"};

  // The observer queue and both stock queues exist before the broker goes offline.
  broker("stop_app");
  const response = await http("http://127.0.0.1:38703/inventory/movements","POST",
    {authorization:"Bearer "+employee,"x-correlation-id":correlationId},
    {variantId,branchId,type:"RECEIPT",quantity:7,reorderPoint:2,catalogSnapshot:{productName:"M05",sku:"M05-F07",variantLabel:"Prueba"}},[201]);
  assert.equal(response.headers.get("x-correlation-id"),correlationId);
  const s = response.body.stock;
  const data = {variantId,branchId,branchName:"Sucursal Centro",onHand:7,reserved:0,available:7,reorderPoint:2,lastUpdatedAt:s.lastUpdatedAt,revision:2};
  iso(data.lastUpdatedAt);
  checkStock(s,data);
  results.persisted = stockRow();
  assert.deepEqual(results.persisted,[7,0,2,"RECEIPT",7,correlationId]);
  const failed = await until("outbox reprogramado",() => { const row=outbox(); return row?.last_error && row; });
  assert.equal(failed.last_error,"RabbitMQ publish failed");
  assert.deepEqual([failed.event_type,failed.payload,failed.published_at,failed.locked_by,failed.locked_until],[key,data,null,null,null]);
  assert.ok(failed.delivery_attempts >= 1 && Date.parse(failed.available_at) > Date.parse(failed.occurred_at));
  broker("start_app");
  const delivered = await until("confirm del outbox",() => {const row=outbox();return row?.published_at && row;});
  assert.equal(delivered.id,failed.id);
  assert.deepEqual([delivered.payload,delivered.last_error,delivered.locked_by,delivered.locked_until],[data,null,null,null]);
  assert.ok(delivered.delivery_attempts > failed.delivery_attempts);
  assert.match(delivered.id,uuid);
  const captured = await one(tap);
  const body = JSON.parse(captured.payload);
  const occurredAt = new Date(delivered.occurred_at).toISOString();
  assert.deepEqual(body,{eventId:delivered.id,eventType:key,producer:"inventory-service",correlationId,occurredAt,data});
  const props = captured.properties;
  const timestamp = props.timestamp;
  assert.ok(Number.isSafeInteger(timestamp) && timestamp >= Math.floor(Date.parse(occurredAt)/1000) && timestamp <= Math.ceil(Date.parse(delivered.published_at)/1000));
  assert.deepEqual([captured.exchange,captured.routing_key,props.content_type,props.delivery_mode,props.message_id,props.type],
    [exchange,key,"application/json",2,body.eventId,key]);
  const {branchName,...visible} = data;
  const projection = {...visible,eventId:body.eventId,correlationId,occurredAt};
  await until("ambos sockets",() => a.events.length && e.events.length);
  assert.deepEqual(a.events,[projection]); assert.deepEqual(e.events,[projection]);
  assert.deepEqual(await topology(),results.topology);
  results.publication = {body,properties:props,exchange:captured.exchange,routingKey:captured.routing_key,socket:a.events[0]};
  results.recovery = {pendingAttempts:failed.delivery_attempts,confirmedAttempts:delivered.delivery_attempts,error:failed.last_error,
    published:true,locksReleased:true};

  // The last, higher revision is an ordered observation barrier on each socket.
  const event = (n,patch) => ({...body,eventId:"fa070000-0000-4000-8000-"+String(n).padStart(12,"0"),data:{...data,...patch}});
  assert.equal(await publish({...body,data:{...data,revision:20}}),true);
  assert.equal(await publish(event(1,{revision:1})),true);
  assert.equal(await publish(event(2,{revision:undefined})),true);
  const legacy = event(3,{variantId:"da070000-0000-4000-8000-000000000002",revision:undefined,branchName:undefined});
  assert.equal(await publish(legacy),true);
  const malformed = event(4,{available:8});
  const incompatible = {...event(5,{}),eventType:"inventory.stock.changed.v2"};
  assert.equal(await publish(incompatible,incompatible.eventType),false);
  for (const bad of [malformed,incompatible]) {
    assert.equal(await publish(bad),true);
    const rejected = await one(dlq);
    assert.deepEqual(JSON.parse(rejected.payload),bad);
    assert.deepEqual([rejected.exchange,rejected.routing_key],[dlx,key]);
    const [death] = rejected.properties.headers["x-death"];
    assert.deepEqual([death.reason,death.queue,death.count],["rejected",queue,1]);
  }
  const newest = event(6,{revision:3});
  assert.equal(await publish(newest),true);
  await until("barrera de revisión",() => [a,e].every(c => c.events.some(x => x.eventId === newest.eventId)));
  for (const c of [a,e]) {
    assert.deepEqual(c.events.map(x => x.eventId),[body.eventId,legacy.eventId,newest.eventId]);
    assert.equal("revision" in c.events[1],false); assert.equal("branchName" in c.events[1],false);
    assert.equal(c.events[2].revision,3);
  }
  const settled = await until("seis ACK y cola vacía",async () => {
    const q = await api("queues/%2F/" + queue);
    return q.message_stats?.ack === 6 && q.messages === 0 && q.messages_unacknowledged === 0 && q;
  });
  results.acknowledgements = {ack:settled.message_stats.ack,unacknowledged:settled.messages_unacknowledged};
  results.filtering = {duplicate:"ack/sin emisión",obsolete:"ack/sin emisión",legacyAfterRevision:"sin emisión",
    isolatedLegacy:"emitido",greaterRevision:3,invalid:"rejected",incompatibleEnvelope:"rejected",v2Routed:false};
  // Socket.IO has no history. A reconnecting client reads authoritative Inventory again.
  a.socket.disconnect();
  await client(admin);
  const snap = await http("http://127.0.0.1:38703/inventory/branches/"+branchId,"GET",{authorization:"Bearer "+admin},undefined,[200]);
  const item = snap.body.items.find(x => x.variantId === variantId);
  checkStock(item,data);
  results.snapshot = {revision:item.revision,available:item.available};
  writeFileSync(output,JSON.stringify({mode,images,oracleSha256:createHash("sha256").update(readFileSync(import.meta.filename)).digest("hex"),results},null,2)+"\n");
  console.log("PASS topología, autorización, persistencia, reintento, contrato AMQP, proyección Socket.IO, filtros/DLQ y snapshot");
} finally {
  for (const socket of sockets) socket.disconnect();
}
