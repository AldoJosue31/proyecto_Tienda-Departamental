import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {readFileSync,writeFileSync} from "node:fs";
const capture=JSON.parse(readFileSync("../original-http.json","utf8"));
const fixture=JSON.parse(readFileSync(".env.principal-fixture","utf8"));
const config=Object.fromEntries(readFileSync(".env.mdd-f05","utf8").trim().split(/\r?\n/).map(line=>line.split("=")));
const original=capture.find(e=>e.stage==="request"&&e.operation==="status");
assert.ok(original);
assert.match(fixture.shipmentId,/^[0-9a-f-]{36}$/);
const db="mdd-f05-pick-pack-logistics-postgres-1";
const label=execFileSync("docker",["inspect","--format",'{{index .Config.Labels "com.docker.compose.project"}}',db],{encoding:"utf8"}).trim();
assert.equal(label,"mdd-f05-pick-pack");
const sql=`SELECT json_build_object(
  'status',s.status,'version',s.version,'assigned',s.courier_id IS NOT NULL,'directoryMatch',s.courier_id = '${fixture.employeeId}',
  'address',s.delivery_address,
  'history',(SELECT json_agg(json_build_array(t.from_status,t.to_status,t.actor_role,t.source) ORDER BY t.created_at,t.id)
    FROM logistics_shipment_transitions t WHERE t.shipment_id=s.id),
  'outbox',(SELECT count(*) FROM logistics_outbox_events o WHERE o.payload->>'shipmentId'=s.id::text)
  ) FROM logistics_shipments s WHERE s.id='${fixture.shipmentId}';`;
const query=()=>JSON.parse(execFileSync("docker",["exec",db,"psql","-XAt","-v","ON_ERROR_STOP=1","-U","logistics_service","-d","logistics_service","-c",sql],{encoding:"utf8"}));
const gateway="http://127.0.0.1:38005";
const login=await fetch(gateway+"/auth/login",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({email:"admin@departamental.local",password:config.SEED_ADMIN_PASSWORD})});
assert.equal(login.status,200);
const token=(await login.json()).accessToken;
assert.ok(token);
const before=query();
const correlation="mdd-f05-original-stale-replay";
let replay=null;
if(before.status==="PENDING"&&before.version!==original.version){
 const response=await fetch(gateway+"/shipments/"+fixture.shipmentId+"/status",{method:"PATCH",headers:{Authorization:"Bearer "+token,"Content-Type":"application/json","X-Correlation-Id":correlation},body:JSON.stringify({status:"PACKING",version:original.version})});
 const {code,message,correlationId}=await response.json();
 replay={http:response.status,code,message,correlationPreserved:correlationId===correlation&&response.headers.get("X-Correlation-Id")===correlation};
 assert.deepEqual(query(),before);
}
const result={fixture:{order:"pedido-original-01",shipment:"envio-original-01",actor:"ADMIN",assignee:"EMPLOYEE habilitado"},browser:capture,persisted:before,directReplay:replay};
writeFileSync("../diagnosis-facts.json",JSON.stringify(result,null,2)+"\n");
console.log(JSON.stringify(result));
