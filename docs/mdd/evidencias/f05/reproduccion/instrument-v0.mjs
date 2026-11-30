import assert from "node:assert/strict";
import {readFileSync,writeFileSync} from "node:fs";
const base=readFileSync("e2e/principal/flows.spec.ts","utf8").replaceAll("3005","33005").replaceAll("18000","38000");
const start=" const card=()=>page.getByRole";
const end=' await capture(page,"pick-pack");';
const instrumentation=` const observed: unknown[] = [];
 const pending: Promise<void>[] = [];
 const match = (target: string) => target.includes("/api/operations/shipments/"+shipment.id+"/");
 const onRequest=(request: import("@playwright/test").Request)=>{
   if (!match(request.url()) || request.method()!=="PATCH") return;
   const body=request.postDataJSON();
   observed.push({stage:"request",operation:request.url().split("/").at(-1),version:body.version,
     ...(body.status ? {desired:body.status} : {courierIsFixture:body.courierId===fixture.employeeId,address:body.deliveryAddress})});
 };
 const onResponse=(response: import("@playwright/test").Response)=>{
   if (!match(response.url()) || response.request().method()!=="PATCH") return;
   const item={stage:"response",operation:response.url().split("/").at(-1),status:response.status()};
   observed.push(item);
   pending.push(response.json().then(body=>{Object.assign(item,{
     ...(body.shipment ? {persistedStatus:body.shipment.status,version:body.shipment.version,assigned:body.shipment.courierId===fixture.employeeId, transitions:body.transitions.map((t: {fromStatus:string|null;toStatus:string;actorRole:string|null;source:string})=>[t.fromStatus,t.toStatus,t.actorRole,t.source])} : {code:body.code,message:body.message})
   });}));
 };
 observed.push({stage:"initial",actor:"ADMIN",status:shipment.status,version:shipment.version,assignment:shipment.courierId??null});
 page.on("request",onRequest);page.on("response",onResponse);
 try{
`;
assert.ok(base.includes(start)&&base.includes(end));
const code=base.replace(start,instrumentation+start).replace(end,end+`
 } finally {
   await Promise.allSettled(pending);
   writeFileSync("../original-http.json",JSON.stringify(observed,null,2)+"\\n");
   page.off("request",onRequest);page.off("response",onResponse);
 }
`);
writeFileSync("e2e/principal/flows-f05.spec.ts",code);
const config=readFileSync("playwright.principal.config.ts","utf8").replaceAll("3005","33005")
 .replace('testDir:"./e2e/principal"', 'testDir:"./e2e/principal",testMatch:"flows-f05.spec.ts"')
 .replace("docs/verification-principal-browser.json","../original-browser.json").replace('project:"web"','project:"mdd-f05-pick-pack"');
writeFileSync("playwright.original-f05.config.ts",config);
