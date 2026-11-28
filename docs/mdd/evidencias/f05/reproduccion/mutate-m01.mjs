import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
const repository = path.resolve(process.argv[2]);
const target = path.resolve("mutation");
assert.notEqual(repository, target);
const requireTool = createRequire(path.join(repository, "package.json"));
const relative = "services/logistics-service";
const model = "models/pim/M-01.json";
const psm = "models/psm/M-01.json";
const generated = relative + "/src/generated/pick-pack.generated.ts";
const fileHash = file => createHash("sha256").update(readFileSync(file)).digest("hex");
mkdirSync(target);
cpSync(path.join(repository, "models/pim"), path.join(target, "models/pim"), { recursive: true });
cpSync(path.join(repository, relative), path.join(target, relative), {
  recursive: true,
  filter: from => ![".env", "node_modules", "dist", "coverage"].includes(path.basename(from)) &&
    !path.basename(from).startsWith(".env.") && !from.endsWith(".tsbuildinfo"),
});
const original = JSON.parse(readFileSync(path.join(target, model), "utf8"));
const dispatch = original.operations.find(operation => operation[0] === "PP-T02");
assert.equal(dispatch[1], "PACKING");
dispatch[1] = "PENDING";
writeFileSync(path.join(target, model), JSON.stringify(original, null, 2) + "\n");
const results = [];
for (const stage of ["validate", "transform", "generate", "check"]) {
  const run = spawnSync(process.execPath, [requireTool.resolve("tsx/cli"), path.join(repository, "scripts/mdd/cli.ts"), stage],
    { cwd: target, encoding: "utf8" });
  console.log("fixture M-01: " + stage + " exit=" + run.status);
  process.stdout.write(run.stdout ?? "");
  process.stderr.write(run.stderr ?? "");
  assert.equal(run.status, 0);
  results.push({ command: stage, exit: run.status });
}
const hashes = Object.fromEntries([model, psm, generated].map(file => [file, {
  canonical: fileHash(path.join(repository, file)), mutated: fileHash(path.join(target, file)),
}]));
assert.ok(Object.values(hashes).every(({ canonical, mutated }) => canonical !== mutated));
execFileSync("git", ["diff", "--exit-code", "--", model, psm, generated], { cwd: repository, stdio: "inherit" });
writeFileSync("mutation-hashes.json", JSON.stringify({ rule: "PP-T02", from: ["PACKING", "PENDING"], hashes, results }, null, 2) + "\n");
