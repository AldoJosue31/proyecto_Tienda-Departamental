import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { setTimeout as delay } from "node:timers/promises";

const project = "mdd-f06-inventory";
const app = project + "-servicio-inventario-1";
const db = project + "-inventory-postgres-1";
const [mode, report] = process.argv.slice(2);
const tags = { baseline: "baseline", candidate: "candidate", canonical: "candidate", mutated: "mutated" };
assert.ok(Object.hasOwn(tags, mode) && report);
const docker = (...args) => execFileSync("docker", args, { encoding: "utf8" }).trim();

for (const [container, port] of [[app, "38603"], [project + "-servicio-autenticacion-1", "38601"], [db, null],
  [project + "-rabbitmq-1", null]]) {
  const [found] = JSON.parse(docker("container", "inspect", container));
  assert.equal(found.Config.Labels["com.docker.compose.project"], project);
  assert.equal(found.State.Running, true);
  assert.deepEqual(Object.values(found.NetworkSettings.Ports).flatMap(ports => ports ?? []),
    port ? [{ HostIp: "127.0.0.1", HostPort: port }] : []);
}
assert.equal(docker("container", "inspect", "--format", "{{.Image}}", app),
  docker("image", "inspect", "--format", "{{.Id}}", project + "-app:" + tags[mode]));

const environment = Object.fromEntries(readFileSync(".env.mdd-f06", "utf8").trim().split(/\r?\n/)
  .map(line => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1)]));
assert.equal(environment.COMPOSE_PROJECT_NAME, project);
const base = "http://127.0.0.1:38603/inventory";
const auth = "http://127.0.0.1:38601/auth/login";
const fixtures = new Map();
const cases = {};

async function login(role) {
  const response = await fetch(auth, {
    method: "POST", headers: { "content-type": "application/json" }, signal: AbortSignal.timeout(15_000),
    body: JSON.stringify({ email: role.toLowerCase() + "@departamental.local", password: environment["SEED_" + role + "_PASSWORD"] }),
  });
  assert.equal(response.status, 200, "login sintético de " + role);
  const { accessToken } = await response.json();
  assert.ok(accessToken, "token del fixture ausente");
  return accessToken;
}
const admin = await login("ADMIN");
const employee = await login("EMPLOYEE");
const customer = await login("CUSTOMER");

async function api(endpoint, { data, token = admin, key, correlation = "mdd-f06-case" } = {}) {
  const response = await fetch(base + endpoint, {
    method: data === undefined ? "GET" : "POST",
    headers: {
      "content-type": "application/json", "x-correlation-id": correlation,
      ...(token ? { authorization: "Bearer " + token } : {}),
      ...(key ? { "idempotency-key": key, "x-internal-service-key": environment.INVENTORY_INTERNAL_SERVICE_KEY } : {}),
    },
    body: data === undefined ? undefined : JSON.stringify(data),
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(response.headers.get("x-correlation-id"), correlation);
  return { http: response.status, body: await response.json() };
}

function success(result, http) {
  assert.equal(result.http, http, result.body?.code ?? "status");
  return result.body;
}
function reject(result, http, code, message) {
  assert.equal(result.http, http);
  assert.equal(result.body.code, code);
  assert.equal(result.body.message, message);
  assert.equal(typeof result.body.correlationId, "string");
  return { http, code, message };
}
const noStock = ["OUT_OF_STOCK", "La variante ya no tiene disponibilidad"];
const invalid = ["VALIDATION_ERROR", "Solicitud inválida"];

const branch = success(await api("/branches"), 200).branches[0].id;
function uuid(value) {
  assert.match(value, /^[a-f0-9]{8}(?:-[a-f0-9]{4}){3}-[a-f0-9]{12}$/i);
  return "'" + value + "'";
}
function fixture(name) {
  assert.ok(!fixtures.has(name));
  const variantId = randomUUID();
  fixtures.set(name, variantId);
  return variantId;
}
function movement(variantId, quantity, type, point, token = employee) {
  return api("/movements", {
    token, correlation: "mdd-f06-movement",
    data: {
      variantId, branchId: branch, quantity, type, reorderPoint: point,
      catalogSnapshot: { productName: "Fixture M-03", sku: "F06-" + variantId.slice(0, 8), variantLabel: "Sintético" },
    },
  });
}
const key = () => "mdd-f06-" + randomUUID();
function reserve(variantId, quantity, idempotencyKey = key(), orderId = randomUUID()) {
  return api("/reservations", {
    token: null, key: idempotencyKey, correlation: "mdd-f06-reserve",
    data: { variantId, branchId: branch, quantity, orderId },
  });
}
function transition(reservation, operation, idempotencyKey = key()) {
  return api("/reservations/" + reservation.id + "/" + operation, {
    token: null, key: idempotencyKey, data: {}, correlation: "mdd-f06-" + operation,
  });
}
const view = stock => [stock.onHand, stock.reserved, stock.available, stock.reorderPoint, stock.revision];
function sql(source, expected = null) {
  const result = spawnSync("docker", ["exec", db, "psql", "-XqAt", "-v", "ON_ERROR_STOP=1", "-v", "VERBOSITY=verbose",
    "-U", "inventory_service", "-d", "inventory_service", "-c", source], { encoding: "utf8", timeout: 15_000 });
  if (expected) {
    assert.equal(result.status, 1);
    assert.ok(result.stderr.includes(expected[0]) && result.stderr.includes(expected[1]), "Criterio SQL inesperado");
    return expected;
  }
  assert.equal(result.status, 0, "Falló la consulta SQL del escenario");
  return result.stdout.trim() ? JSON.parse(result.stdout.trim()) : null;
}

function state(variant) {
  return sql(`SELECT json_build_object(
 'balance', json_build_array(s.on_hand,s.reserved,s.on_hand-s.reserved,s.reorder_point,s.revision),
 'movements', (SELECT COALESCE(json_agg(json_build_array(m.type,m.quantity,m.on_hand_delta,m.reserved_delta,m.actor_role,m.correlation_id IS NOT NULL) ORDER BY m.created_at,m.id),'[]')
  FROM inventory_movements m WHERE m.stock_id=s.id),
 'reservations', (SELECT COALESCE(json_agg(json_build_array(r.status,r.quantity,r.actor) ORDER BY r.created_at,r.id),'[]')
  FROM inventory_reservations r WHERE r.stock_id=s.id),
 'operations', (SELECT COALESCE(json_agg(json_build_array(o.operation,o.actor) ORDER BY o.created_at,o.id),'[]')
  FROM inventory_reservation_operations o JOIN inventory_reservations r ON r.id=o.reservation_id WHERE r.stock_id=s.id),
 'audit', (SELECT COALESCE(json_agg(json_build_array(a.action,a.actor_role,a.result,a.correlation_id IS NOT NULL) ORDER BY a.created_at,a.id),'[]')
  FROM inventory_audit_log a WHERE a.stock_id=s.id),
 'events', (SELECT COALESCE(json_agg(json_build_array(e.event_type,e.payload->'revision',e.payload->'onHand',e.payload->'reserved',e.payload->'available',e.payload->'reorderPoint',
   e.correlation_id IS NOT NULL,e.published_at IS NOT NULL) ORDER BY (e.payload->>'revision')::bigint,e.event_type DESC),'[]')
  FROM inventory_outbox_events e WHERE e.payload->>'variantId'=s.variant_id::text AND e.payload->>'branchId'=s.branch_id::text)
 ) FROM inventory_stock s WHERE s.variant_id=${uuid(variant)} AND s.branch_id=${uuid(branch)};`);
}

async function until(read, predicate, label) {
  for (let attempt = 0; attempt < 30; attempt++) {
    const value = read();
    if (predicate(value)) return value;
    await delay(250);
  }
  assert.fail(label);
}
function confirmed(variant, count) {
  return until(() => state(variant), item => item?.events.length === count && item.events.every(event => event[7]),
    "Outbox pendiente o cantidad incorrecta para " + [...fixtures].find(([, id]) => id === variant)?.[0]);
}
async function lowSet() {
  const { items } = success(await api("/low-stock"), 200);
  return new Set(items.map(stock => stock.variantId));
}
const low = snapshot => snapshot.events.filter(event => event[0] === "inventory.low-stock.v1");
const revisions = snapshot => snapshot.events.filter(event => event[0] === "inventory.stock.changed.v1").map(event => event[1]);
function inventoryRules(inputs) {
  const program = `
    const { availableStock, isLowStock } = require("/app/dist/generated/stock-rules.generated.js");
    process.stdout.write(JSON.stringify(JSON.parse(process.argv[1]).map(([onHand,reserved,point]) => {
      const available = availableStock(onHand,reserved);
      return [available,isLowStock(available,point)];
    })));
  `;
  return JSON.parse(docker("exec", app, "node", "-e", program, JSON.stringify(inputs)));
}

async function scenario(name, action) {
  cases[name] = await action();
  console.log("PASS " + name);
}

if (mode === "baseline" || mode === "candidate") {
  await scenario("T-M-03-01 · matriz diferencial SQL, HTTP y TypeScript", async () => {
    const inputs = [
      { name: "above", point: 4, qty: 7, reserved: 2, expected: [5, false] },
      { name: "equal", point: 5, qty: 7, reserved: 2, expected: [5, true] },
      { name: "below", point: 6, qty: 7, reserved: 2, expected: [5, true] },
      { name: "null", point: null, qty: 7, reserved: 2, expected: [5, false] },
      { name: "fullyReserved", point: 0, qty: 7, reserved: 7, expected: [0, true] },
      { name: "zero", point: 0, qty: 1, reserved: 0, expected: [0, true] },
      { name: "maximum", point: 1_000_000, qty: 1_000_000, reserved: 0, expected: [1_000_000, true] },
    ];
    const results = [];
    for (const item of inputs) {
      const id = fixture(item.name);
      let stock = success(await movement(id, item.qty, "RECEIPT", item.point), 201).stock;
      if (item.reserved) stock = success(await reserve(id, item.reserved), 201).reservation.stock;
      if (item.name === "zero") stock = success(await movement(id, 1, "ADJUSTMENT_OUT"), 201).stock;
      const expectedEvents = stock.revision - 1 + Number(item.expected[1]);
      const persisted = await confirmed(id, expectedEvents);
      assert.deepEqual(view(stock), persisted.balance);
      assert.equal(isLowAtRevision(persisted, stock.revision), item.expected[1]);
      const sqlResult = sql(`SELECT json_build_array(on_hand-reserved, reorder_point IS NOT NULL AND (on_hand-reserved)<=reorder_point)
        FROM inventory_stock WHERE variant_id=${uuid(id)} AND branch_id=${uuid(branch)}`);
      assert.deepEqual(sqlResult, item.expected);
      assert.equal((await lowSet()).has(id), item.expected[1]);
      results.push({ case: item.name, balance: persisted.balance, sql: sqlResult, event: item.expected[1] });
    }
    const ts = inventoryRules(results.map(({ balance: [onHand, reserved, , point] }) => [onHand, reserved, point]));
    assert.deepEqual(ts, results.map(result => result.sql));
    return results.map((result, index) => ({ ...result, generated: ts[index], inLowStockHttp: result.sql[1] }));
  });

  await scenario("T-M-03-02 · DTO, roles y límites de persistencia", async () => {
    const unused = fixture("dto");
    const responses = [];
    for (const quantity of [-1, 0, 1.5, 1_000_001, null]) {
      responses.push({ quantity, movement: reject(await movement(unused, quantity, "RECEIPT", 0), 400, ...invalid),
        reservation: reject(await reserve(unused, quantity), 400, ...invalid) });
    }
    for (const point of [-1, 1.5, 1_000_001]) {
      responses.push({ point, movement: reject(await movement(unused, 1, "RECEIPT", point), 400, ...invalid) });
    }
    const forbidden = reject(await movement(unused, 1, "RECEIPT", 0, customer), 403, "FORBIDDEN", "No tienes permisos para esta operación");
    const unauthorized = reject(await api("/reservations", { token: null, data: {} }), 401, "UNAUTHORIZED", "Servicio interno no autorizado");
    assert.equal(state(unused), null);

    const max = fixture("dtoMaximum");
    const received = success(await movement(max, 1_000_000, "RECEIPT", 1_000_000), 201).stock;
    const maxReserve = success(await reserve(max, 1_000_000), 201).reservation.stock;
    const added = success(await movement(max, "1", "ADJUSTMENT_IN", undefined, admin), 201).stock;
    assert.deepEqual(view(received), [1_000_000, 0, 1_000_000, 1_000_000, 2]);
    assert.deepEqual(view(maxReserve), [1_000_000, 1_000_000, 0, 1_000_000, 3]);
    assert.deepEqual(view(added), [1_000_001, 1_000_000, 1, 1_000_000, 4]);
    const rejected = reject(await movement(max, 2, "PHYSICAL_SALE"), 409, ...noStock);
    const persisted = await confirmed(max, 6);
    assert.deepEqual(persisted.balance, view(added));
    assert.equal(persisted.movements.length, 2);
    assert.equal(persisted.audit.length, 3);
    return { responses, forbidden, unauthorized, rejected, persisted };
  });

  await scenario("T-M-03-02 · movimientos, umbral nulo, liberación y commit", async () => {
    const id = fixture("lifecycle");
    success(await movement(id, 7, "RECEIPT", 5), 201);
    const reserved = success(await reserve(id, 2), 201).reservation;
    assert.deepEqual(view(reserved.stock), [7, 2, 5, 5, 3]);
    const down = success(await movement(id, 1, "ADJUSTMENT_OUT", null), 201).stock;
    const up = success(await movement(id, 1, "ADJUSTMENT_IN"), 201).stock;
    assert.deepEqual(view(down), [6, 2, 4, 5, 4]);
    assert.deepEqual(view(up), [7, 2, 5, 5, 5]);
    const released = success(await transition(reserved, "release"), 201).reservation;
    assert.equal(released.status, "RELEASED");
    assert.deepEqual(view(released.stock), [7, 0, 7, 5, 6]);
    const forCommit = success(await reserve(id, 1), 201).reservation;
    const commitKey = key();
    const committed = success(await transition(forCommit, "commit", commitKey), 201).reservation;
    const replay = success(await transition(forCommit, "commit", commitKey), 201).reservation;
    assert.equal(replay.id, committed.id);
    assert.equal(replay.status, "COMMITTED");
    assert.deepEqual(view(committed.stock), [6, 0, 6, 5, 8]);
    const persisted = await confirmed(id, 10);
    assert.deepEqual(revisions(persisted), [2, 3, 4, 5, 6, 7, 8]);
    assert.deepEqual(low(persisted).map(event => event[1]), [3, 4, 5]);
    assert.deepEqual(persisted.operations.map(([op]) => op), ["RELEASE", "COMMIT"]);
    assert.equal(persisted.movements.length, 5);
    assert.equal(persisted.audit.length, 7);
    return { down: view(down), up: view(up), released: view(released.stock), commitReplay: true, persisted };
  });

  await scenario("T-M-03-02 · competencia real, reserva exacta y replay", async () => {
    const id = fixture("race");
    success(await movement(id, 1, "RECEIPT", 0), 201);
    const keys = [key(), key()];
    const responses = await Promise.all(keys.map(idempotencyKey => reserve(id, 1, idempotencyKey)));
    assert.deepEqual(responses.map(response => response.http).sort(), [201, 409]);
    reject(responses.find(response => response.http === 409), 409, ...noStock);
    const index = responses.findIndex(response => response.http === 201);
    const original = responses[index].body.reservation;
    const replay = success(await reserve(id, 77, keys[index]), 201).reservation;
    assert.equal(replay.id, original.id);
    assert.equal(replay.quantity, 1);
    assert.deepEqual(view(replay.stock), [1, 1, 0, 0, 3]);
    const rejectedMove = reject(await movement(id, 1, "ADJUSTMENT_OUT"), 409, ...noStock);
    const persisted = await confirmed(id, 3);
    assert.deepEqual(persisted.reservations, [["RESERVED", 1, "orders-service"]]);
    assert.equal(persisted.movements.length, 1);
    assert.equal(persisted.audit.length, 2);
    return { competition: [201, 409], sameReservationOnReplay: true, rejectedMove, persisted };
  });

  await scenario("T-M-03-02 · expiración confirmada antes de 409", async () => {
    const id = fixture("expiry");
    success(await movement(id, 2, "RECEIPT", 0), 201);
    const original = success(await reserve(id, 1), 201).reservation;
    sql(`UPDATE inventory_reservations SET expires_at=NOW()-interval '1 minute' WHERE id=${uuid(original.id)}`);
    const expired = reject(await transition(original, "commit"), 409, "RESERVATION_EXPIRED", "La reserva ya venció");
    const persisted = await confirmed(id, 3);
    assert.deepEqual(persisted.balance, [2, 0, 2, 0, 4]);
    assert.deepEqual(persisted.reservations, [["EXPIRED", 1, "orders-service"]]);
    assert.deepEqual(persisted.operations, []);
    assert.equal(persisted.movements[1][0], "RESERVATION_EXPIRE");
    assert.equal(persisted.audit.at(-1)[0], "RESERVATION_EXPIRED");
    return { expired, persisted };
  });

  await scenario("T-M-03-02 · CHECK, UNIQUE y revisión segura en PostgreSQL", async () => {
    const id = fixture("sqlBounds");
    const insert = (variant, values) => `INSERT INTO inventory_stock(variant_id,branch_id,on_hand,reserved,reorder_point,revision)
      VALUES (${uuid(variant)},${uuid(branch)},${values});`;
    const errors = [
      sql(insert(id, "-1,0,NULL,1"), ["23514", "inventory_stock_on_hand_nonnegative"]),
      sql(insert(id, "5,-1,NULL,1"), ["23514", "inventory_stock_reserved_nonnegative"]),
      sql(insert(id, "5,6,NULL,1"), ["23514", "inventory_stock_reserved_not_greater_than_on_hand"]),
      sql(insert(id, "5,1,-1,1"), ["23514", "inventory_stock_reorder_point_nonnegative"]),
      sql(insert(id, "5,1,NULL,0"), ["23514", "inventory_stock_revision_check"]),
      sql(insert(id, "2147483648,0,NULL,1"), ["22003", "out of range"]),
    ];
    assert.equal(state(id), null);
    sql(insert(id, "2147483647,0,NULL,9007199254740991"));
    errors.push(sql(insert(id, "0,0,0,1"), ["23505", "inventory_stock_variant_branch_key"]));
    errors.push(sql(`UPDATE inventory_stock SET reserved=1 WHERE variant_id=${uuid(id)} AND branch_id=${uuid(branch)}`,
      ["23514", "inventory_stock_revision_check"]));
    const stock = success(await api("/branches/" + branch), 200).items.find(item => item.variantId === id);
    assert.deepEqual(view(stock), [2_147_483_647, 0, 2_147_483_647, null, Number.MAX_SAFE_INTEGER]);
    assert.deepEqual(state(id).balance, view(stock));
    assert.deepEqual(inventoryRules([[2_147_483_647, 0, null]]), [[2_147_483_647, false]]);
    return { errors, http: view(stock), persisted: state(id).balance };
  });

  await scenario("T-M-03-02 · reposición y deduplicación mediante RabbitMQ real", async () => {
    const id = fixture("restock");
    success(await movement(id, 5, "RECEIPT", 2), 201);
    const data = {
      eventId: randomUUID(), eventType: "order.cancelled.v1", occurredAt: new Date().toISOString(),
      correlationId: "mdd-f06-restock", producer: "orders-service",
      data: { orderId: randomUUID(), items: [{ variantId: id, branchId: branch, quantity: 1 }, { variantId: id, branchId: branch, quantity: 2 }] },
    };
    const publisher = `
      const amqp = require("amqplib");
      (async () => {
        const connection = await amqp.connect(process.env.RABBITMQ_URL);
        const channel = await connection.createConfirmChannel();
        const payload = Buffer.from(process.argv[1]);
        for (let i = 0; i < 2; i++) channel.publish("departamental.events","order.cancelled.v1",payload,{persistent:true});
        await channel.waitForConfirms();
        await channel.close();
        await connection.close();
      })().catch(() => { process.exitCode = 1; });
    `;
    docker("exec", app, "node", "-e", publisher, JSON.stringify(data));
    const persisted = await confirmed(id, 2);
    assert.deepEqual(persisted.balance, [8, 0, 8, 2, 3]);
    assert.deepEqual(persisted.movements[1].slice(0,4), ["ORDER_CANCELLATION_RESTOCK", 3, 3, 0]);
    assert.equal(persisted.movements.length, 2);
    assert.equal(persisted.audit.length, 2);
    assert.equal(sql(`SELECT to_json(count(*)) FROM inventory_processed_events WHERE event_id=${uuid(data.eventId)}`), 1);
    return { deliveriesConfirmed: 2, processedOnce: true, persisted };
  });
} else {
  await scenario("F06-MUTACION-INV-04 · igualdad en servicio real", async () => {
    const id = fixture("mutation");
    success(await movement(id, 7, "RECEIPT", 5), 201);
    const reserved = success(await reserve(id, 2), 201).reservation;
    assert.deepEqual(view(reserved.stock), [7, 2, 5, 5, 3]);
    const expected = mode === "canonical";
    const persisted = await confirmed(id, expected ? 3 : 2);
    assert.equal(low(persisted).length, Number(expected));
    const inSqlList = (await lowSet()).has(id);
    assert.equal(inSqlList, true);
    const [[available, generated]] = inventoryRules([[7, 2, 5]]);
    assert.deepEqual([available, generated], [5, expected]);
    assert.deepEqual(revisions(persisted), [2, 3]);
    return { http: 201, inSqlList, generated, lowStockEvents: low(persisted).length, persisted };
  });
}

function isLowAtRevision(snapshot, revision) {
  return low(snapshot).some(event => event[1] === revision);
}
writeFileSync(report, JSON.stringify({ mode, count: Object.keys(cases).length, cases }, null, 2) + "\n");
console.log("PASS " + Object.keys(cases).length + " casos reales de Inventory");
