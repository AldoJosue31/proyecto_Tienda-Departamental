const assert = require("node:assert/strict");
const { execFileSync, spawnSync } = require("node:child_process");
const { appendFileSync, existsSync, mkdtempSync, readFileSync, realpathSync, rmdirSync, unlinkSync, writeFileSync } = require("node:fs");
const { createRequire } = require("node:module");
const { tmpdir } = require("node:os");
const path = require("node:path");

const [target, bash = "bash"] = process.argv.slice(2);
assert.ok(target, "Indica un worktree temporal y limpio con npm ci ejecutado.");
const cwd = realpathSync(target);
const git = (...args) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
assert.equal(realpathSync(git("rev-parse", "--show-toplevel")), cwd);
assert.equal(spawnSync("git", ["symbolic-ref", "-q", "HEAD"], { cwd }).status, 1);
assert.equal(git("status", "--porcelain"), "");
assert.equal(path.dirname(cwd), realpathSync(tmpdir()));
assert.match(path.basename(cwd), /^mdd-f13-quality-/);

const runner = "scripts/check-mdd-quality.mjs";
const workflow = ".github/workflows/ci.yml";
const inventoryPim = "models/pim/M-03.json";
const generated = "services/inventory-service/src/generated/stock-rules.generated.ts";
const failingTest = "tests/mdd/f13-forced-failure.test.ts";
const stableArtifacts = git("ls-files", "models/psm", ":(glob)services/*/src/generated/*.generated.ts").split(/\r?\n/);
const artifacts = () => stableArtifacts.map(file => readFileSync(path.join(cwd, file)));
const cases = [];

function runGate(id, { code = 0, modelFile, mutate, expected, steps }) {
  const file = modelFile && path.join(cwd, modelFile);
  const original = file && existsSync(file) ? readFileSync(file) : null;
  try {
    if (file) mutate(file);
    const before = artifacts();
    const result = spawnSync(process.execPath, [runner], {
      cwd, encoding: "utf8", env: { ...process.env, NO_COLOR: "1", FORCE_COLOR: "0" },
    });
    assert.ifError(result.error);
    const out = result.stdout + result.stderr;
    assert.equal(result.status, code, out);
    assert.match(out, expected);
    const reached = [...out.matchAll(/^> npm run (mdd:\w+)\r?$/gm)].map(match => match[1]);
    assert.deepEqual(reached, steps);
    assert.deepEqual(artifacts(), before);
    const suite = out.match(/Tests\s+(\d+) passed/);
    const failed = out.match(/(mdd:\w+) failed \((\d+)\)/);
    if (id === "canonical") assert.ok(suite, "Falta el resumen de pruebas MDD.");
    cases.push({ id, exitCode: result.status, reached, generatedBytesPreserved: true,
      ...(suite ? { vitestPassed: Number(suite[1]) } : {}),
      ...(failed ? { failedCommand: failed[1], commandExitCode: Number(failed[2]) } : {}),
    });
  } finally {
    if (original) writeFileSync(file, original);
    else if (file && existsSync(file)) unlinkSync(file);
  }
  assert.equal(git("status", "--porcelain"), "");
}

const readOnly = ["mdd:validate", "mdd:check"];
const full = [...readOnly, "mdd:transform", "mdd:generate", "mdd:check", "mdd:test"];
runGate("canonical", { expected: /MDD quality check passed/, steps: full });
runGate("invalid-pim", {
  code: 1, modelFile: inventoryPim, mutate: file => writeFileSync(file, "{"),
  expected: /\[invalid_json\][\s\S]*mdd:validate failed \(2\)/, steps: ["mdd:validate"],
});
runGate("outdated-typescript", {
  code: 1, modelFile: generated, mutate: file => appendFileSync(file, "// F13 controlled drift\n"),
  expected: /changed [^\r\n]*stock-rules\.generated\.ts[\s\S]*mdd:check failed \(1\)/, steps: readOnly,
});
runGate("valid-pim-psm-mismatch", {
  code: 1, modelFile: inventoryPim, mutate: file => {
    const model = JSON.parse(readFileSync(file));
    assert.equal(model.low[1], "le");
    model.low[1] = "lt";
    writeFileSync(file, JSON.stringify(model));
  },
  expected: /changed models\/psm\/M-03\.json[\s\S]*mdd:check failed \(1\)/, steps: readOnly,
});
runGate("mandatory-test-failure", {
  code: 1, modelFile: failingTest, mutate: file => {
    writeFileSync(file, 'import { it, expect } from "vitest";\nit("F13 forced failure", () => expect(false).toBe(true));\n', { flag: "wx" });
  },
  expected: /F13 forced failure[\s\S]*mdd:test failed \(1\)/, steps: full,
});

const yaml = createRequire(path.join(cwd, "package.json"))("js-yaml");
const old = yaml.load(git("show", `de7165d60f95f60bf72e4636994faa8faf8f8c61:${workflow}`));
const current = yaml.load(readFileSync(path.join(cwd, workflow), "utf8"));
for (const field of ["on", "permissions", "concurrency"]) assert.deepEqual(current[field], old[field]);
for (const [id, job] of Object.entries(old.jobs)) assert.deepEqual(current.jobs[id], job);
const gate = current.jobs["quality-gate"];
assert.deepEqual(gate.needs, ["web", "services", "release-integration", "mdd"]);
assert.equal(gate.if, "${{ always() }}");
const step = gate.steps[0];
assert.deepEqual(Object.values(step.env), gate.needs.map(id => "${{ needs." + id + ".result }}"));

const summaryRoot = mkdtempSync(path.join(realpathSync(tmpdir()), "mdd-f13-summary-"));
const summaries = [];
try {
  const file = path.join(summaryRoot, "summary.md");
  const sha = git("rev-parse", "HEAD");
  const env = { ...process.env, GITHUB_STEP_SUMMARY: file.replaceAll("\\", "/"), GITHUB_SHA: sha };
  for (const key of Object.keys(step.env)) env[key] = "success";
  for (const [key, status] of [[null, null], ["MDD_RESULT", "failure"], ["SERVICES_RESULT", "skipped"], ["RELEASE_RESULT", "cancelled"], ["WEB_RESULT", ""]]) {
    writeFileSync(file, "");
    const result = spawnSync(bash, ["--noprofile", "--norc", "-e", "-o", "pipefail", "-c", step.run], {
      cwd, encoding: "utf8", env: key ? { ...env, [key]: status } : env,
    });
    assert.ifError(result.error);
    assert.equal(result.status, key ? 1 : 0, result.stderr);
    const summary = readFileSync(file, "utf8");
    assert.ok(summary.includes(sha));
    assert.ok(summary.includes(`Automated checks passed: **${!key}**`));
    if (key) assert.ok(summary.includes(`| ${status || "missing"} |`));
    summaries.push({ simulatedResult: key ? `${key}=${status || "missing"}` : "all-success", exitCode: result.status });
  }
} finally {
  unlinkSync(path.join(summaryRoot, "summary.md"));
  rmdirSync(summaryRoot);
}

const win = process.platform === "win32";
const check = spawnSync(win ? "cmd.exe" : "npm", win ? ["/d", "/c", "npm", "run", "mdd:check"] : ["run", "mdd:check"], {
  cwd, encoding: "utf8",
});
assert.ifError(check.error);
assert.equal(check.status, 0, check.stdout + check.stderr);
const hashes = Object.fromEntries([...check.stdout.matchAll(/^ok (\S+) sha256=([a-f\d]{64})\r?$/gm)].map(match => [match[1], match[2]]));
assert.deepEqual(Object.keys(hashes).sort(), stableArtifacts.sort());
assert.equal(git("status", "--porcelain"), "");

console.log(JSON.stringify({
  sha: git("rev-parse", "HEAD"), tree: git("rev-parse", "HEAD^{tree}"), cases, summaries,
  originalJobsEqual: true, canonicalCheckAfterFixtures: { exitCode: check.status, hashes },
}, null, 2));
