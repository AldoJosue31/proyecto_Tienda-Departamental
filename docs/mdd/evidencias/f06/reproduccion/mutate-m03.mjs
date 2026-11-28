import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

const repository = path.resolve(process.argv[2]);
const temporary = path.resolve("mutation");
assert.ok(path.basename(path.dirname(temporary)).startsWith("mdd-f06-"));
const requireRoot = createRequire(path.join(repository, "package.json"));
const paths = [
  "models/pim/M-03.json", "models/psm/M-03.json", "services/inventory-service/src/generated/stock-rules.generated.ts",
];
const unchanged = [
  "models/pim/M-01.json", "models/pim/M-05.json", "models/psm/M-01.json", "models/psm/M-05.json",
  "services/logistics-service/src/generated/pick-pack.generated.ts",
  "services/inventory-service/src/generated/stock-event.generated.ts",
  "services/realtime-service/src/generated/stock-binding.generated.ts",
];
const inventory = "services/inventory-service";
const digest = file => createHash("sha256").update(readFileSync(file)).digest("hex");
const canonical = Object.fromEntries([...paths, ...unchanged].map(file => [file, digest(path.join(repository, file))]));

mkdirSync(temporary);
cpSync(path.join(repository, "models/pim"), path.join(temporary, "models/pim"), { recursive: true });
mkdirSync(path.join(temporary, inventory), { recursive: true });
for (const file of ["Dockerfile", "docker-entrypoint.sh", "package.json", "package-lock.json",
  "tsconfig.json", "tsconfig.build.json", "migrations", "src"]) {
  cpSync(path.join(repository, inventory, file), path.join(temporary, inventory, file), { recursive: true });
}
const model = path.join(temporary, paths[0]);
const pim = JSON.parse(readFileSync(model, "utf8"));
assert.equal(pim.low[1], "le");
pim.low[1] = "lt";
writeFileSync(model, JSON.stringify(pim, null, 2) + "\n");
const commands = [];
for (const stage of ["validate", "transform", "generate", "check"]) {
  const result = spawnSync(process.execPath, [requireRoot.resolve("tsx/cli"), path.join(repository, "scripts/mdd/cli.ts"), stage],
    { cwd: temporary, encoding: "utf8" });
  console.log("M-03 temporal " + stage + " exit=" + result.status);
  process.stdout.write(result.stdout ?? "");
  process.stderr.write(result.stderr ?? "");
  assert.equal(result.status, 0);
  commands.push({ stage, exitCode: result.status });
}
const hashes = Object.fromEntries(paths.map(file => [file, { canonical: canonical[file], mutated: digest(path.join(temporary, file)) }]));
assert.ok(Object.values(hashes).every(result => result.canonical !== result.mutated));
for (const file of unchanged) assert.equal(digest(path.join(temporary, file)), canonical[file], file);
execFileSync("git", ["diff", "--exit-code", "--", ...paths, ...unchanged], { cwd: repository, stdio: "inherit" });
for (const file of [...paths, ...unchanged]) assert.equal(digest(path.join(repository, file)), canonical[file], file);
writeFileSync("mutation-hashes.json", JSON.stringify({
  rule: "INV-04", source: "low[1]", change: ["le", "lt"], hashes, unchanged, commands,
}, null, 2) + "\n");
