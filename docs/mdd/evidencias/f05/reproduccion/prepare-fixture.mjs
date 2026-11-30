import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {mkdirSync,readFileSync,writeFileSync} from "node:fs";
const expected={"pasarela-api":"38005","aplicacion-web":"33005","smtp-capture":"38000","logistics-postgres":null};
const project="mdd-f05-pick-pack";
for(const [service, port] of Object.entries(expected)){
  const container=JSON.parse(execFileSync("docker",["inspect",project+"-"+service+"-1"],{encoding:"utf8"}))[0];
  assert.equal(container.Config.Labels["com.docker.compose.project"],project);
  assert.equal(container.State.Running,true);
  assert.deepEqual(Object.values(container.NetworkSettings.Ports).flatMap(x=>x??[]),port?[{HostIp:"127.0.0.1",HostPort:port}]:[]);
}
let fixture=readFileSync("scripts/prepare-principal-demo.mjs","utf8");
fixture=fixture.replace(/const release=.*\r?\nfor\(const image.*\r?\n/,'const release={releaseId:"mdd-f05-pick-pack"};\n').replace("localhost:8000","127.0.0.1:38005");
fixture=fixture.replace(/^const sql=.*\r?\nexecFileSync.*\r?\n/m,"");
assert.ok(!fixture.includes("web-auth-postgres-1"));
assert.ok(!fixture.includes("web-\u0024{image.service}-1"));
mkdirSync("run",{recursive:true});
writeFileSync("run/prepare-f05-body.mjs",fixture);
execFileSync(process.execPath,["run/prepare-f05-body.mjs"],{stdio:"inherit"});
