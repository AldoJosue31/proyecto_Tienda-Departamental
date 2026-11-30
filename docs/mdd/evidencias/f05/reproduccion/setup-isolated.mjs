import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {existsSync, readFileSync, writeFileSync} from "node:fs";
import {createServer} from "node:net";
const project="mdd-f05-pick-pack";
const docker=(...args)=>execFileSync("docker",args,{encoding:"utf8"}).trim();
const list=(...args)=>docker(...args).split(/\r?\n/).filter(Boolean);
const envConfig=".env.mdd-f05";
const services=["autenticacion","catalogo","inventario","precios","pedidos","tiempo-real","analitica","clientes","notificaciones"].map(s=>"servicio-"+s).concat("pasarela-api");
const serviceName=service=>service==="aplicacion-web"?"web":service==="servicio-logistica"?"logistics":"dep-"+service;
const image=service=>project+"-"+serviceName(service)+":baseline";
const fixedNetworks=["edge","auth-internal","catalog-internal","inventory-internal","pricing-internal","orders-internal","realtime-internal","analytics-internal","logistics-internal","crm-internal","notification-egress","notification-internal","events-internal"];
const runningIds=list("ps","-aq","--filter","label=com.docker.compose.project=web");
const main=(runningIds.length ? JSON.parse(docker("inspect",...runningIds)) : []).map(c=>({name:c.Name,id:c.Id,running:c.State.Running}));
assert.ok(main.length===0 || main.length===24);
assert.ok(main.every(c=>c.running));
writeFileSync("../main-before.json",JSON.stringify(main.sort((a,b)=>a.name.localeCompare(b.name)),null,2)+"\n");
assert.equal(list("ps","-aq","--filter","label=com.docker.compose.project="+project).length,0);
assert.equal(list("volume","ls","-q","--filter","label=com.docker.compose.project="+project).length,0);
assert.equal(list("network","ls","-q","--filter","label=com.docker.compose.project="+project).length,0);
const networks=list("network","ls","-q");
assert.ok(JSON.parse(docker("network","inspect",...networks)).flatMap(n=>n.IPAM.Config??[]).every(n=>!n.Subnet?.startsWith("10.247.")));
for(const port of [33005,38000,38005]){
  await new Promise((resolve,reject)=>{const probe=createServer();probe.once("error",reject);probe.listen(port,"127.0.0.1",()=>probe.close(resolve));});
}
assert.equal(execFileSync("git",["rev-parse","HEAD"],{encoding:"utf8"}).trim(),"fc297e3c514cd2f0134bfc637f2a018aa6565f75");
assert.ok([envConfig,".env",".env.integration"].every(file=>!existsSync(file)));
execFileSync(process.execPath,["scripts/setup-integration.mjs"],{stdio:"inherit"});
const setting={
  COMPOSE_PROJECT_NAME:project, DATA_NETWORK_PREFIX:"10.247", RABBITMQ_HOSTNAME:project+"-rabbit",
  WEB_HOST_PORT:"33005", PUBLIC_GATEWAY_URL:"http://localhost:38005",
  CORS_ALLOWED_ORIGIN:"http://localhost:33005", APP_PUBLIC_ORIGIN:"http://localhost:33005"
};
let content=readFileSync(".env.integration","utf8").replace(/\r?\n/g,"\n").trimEnd();
for(const [key,value] of Object.entries(setting)) content=content.replace(new RegExp("^"+key+"=.*$","m"),key+"="+value);
for(const key of [envConfig,".env"]) writeFileSync(key,content+"\n",{mode:0o600});
const pins={};
for(const service of services) {
  const id=docker("image","inspect","--format","{{.Id}}","web-"+service+":latest");
  docker("image","tag",id,image(service));
  pins[service]=id;
}
writeFileSync("../dependency-images.json",JSON.stringify(pins,null,2)+"\n");
const ports={"aplicacion-web":"33005:3000","pasarela-api":"38005:8000","smtp-capture":"38000:8025"};
let overlay="services:\n";
for(const service of [...services,"aplicacion-web","servicio-logistica","smtp-capture"]){
  overlay+="  "+service+":\n";
  if(service!=="smtp-capture") overlay+="    image: "+image(service)+"\n";
  if(ports[service]) overlay+='    ports: !override ["127.0.0.1:'+ports[service]+'"]\n';
}
overlay+="networks:\n";
for(const [i,net] of fixedNetworks.entries()) overlay+="  "+net+":\n    ipam:\n      config:\n        - subnet: 10.247."+(32+i)+".0/28\n";
writeFileSync("../compose-f05.yaml",overlay);
console.log("Aislamiento comprobado: 24 contenedores principales intactos, sin recursos previos del proyecto de fase, prefijo 10.247 y tres puertos loopback libres.");
