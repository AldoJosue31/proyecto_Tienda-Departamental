import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const [area,report] = process.argv.slice(2);
assert.ok(path.basename(area).startsWith("mdd-f07-"));
const copy = path.resolve(area,"mutation"), root = process.cwd();
mkdirSync(copy);
const paths = execFileSync("git",["ls-files","models/pim","models/psm","services/inventory-service","services/realtime-service","services/logistics-service/src/generated"],{encoding:"utf8"}).trim().split(/\r?\n/);
for (const file of paths) cpSync(file,path.join(copy,file));
const model = "models/pim/M-05.json";
const original = readFileSync(model,"utf8"), before = JSON.parse(original);
const edited = original.replace('"inventory-stock"','"inventory-stock-prueba"'), after = JSON.parse(edited);
const expected = structuredClone(before);
expected.subscription[2] = "inventory-stock-prueba";
assert.deepEqual(after,expected);
writeFileSync(path.join(copy,model),edited);
const commands = [];
for (const step of ["validate","transform","generate","check"]) {
  const result = spawnSync(process.execPath,[createRequire(path.join(root,"package.json")).resolve("tsx/cli"),path.join(root,"scripts/mdd/cli.ts"),step],{cwd:copy,stdio:"inherit"});
  assert.equal(result.status,0);
  commands.push({step,exitCode:result.status});
}
const digest = f => createHash("sha256").update(readFileSync(f)).digest("hex");
const hashes = Object.fromEntries(paths.filter(f => f.startsWith("models/") || f.includes("/src/generated/")).map(f =>
  [f,{canonical:digest(f),mutation:digest(path.join(copy,f))}]));
assert.deepEqual(Object.keys(hashes).filter(f => hashes[f].canonical !== hashes[f].mutation).sort(),[
  model,"models/psm/M-05.json","services/realtime-service/src/generated/stock-binding.generated.ts",
].sort());
writeFileSync(report,JSON.stringify({field:"subscription[2]",before:before.subscription,after:after.subscription,hashes,commands},null,2)+"\n");
