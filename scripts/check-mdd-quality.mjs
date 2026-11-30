import { execFileSync, spawnSync } from "node:child_process";

const artifactPaths = ["models/psm", ":(glob)services/*/src/generated/*.generated.ts"];

function npmRun(name) {
  console.log(`\n> npm run ${name}`);
  const windows = process.platform === "win32";
  const args = windows ? ["/d", "/c", "npm", "run", name] : ["run", name];
  const result = spawnSync(windows ? "cmd.exe" : "npm", args, { stdio: "inherit" });
  if (result.status !== 0) {
    throw new Error(`${name} failed (${result.status ?? result.signal ?? result.error?.code ?? "unknown"}).`);
  }
}

function requireVersionedArtifacts() {
  const changes = execFileSync("git", [
    "status", "--porcelain=v1", "--untracked-files=all", "--ignored=matching", "--", ...artifactPaths,
  ], { encoding: "utf8" }).trim();
  if (changes) throw new Error(`MDD artifacts differ from the checked-out revision:\n${changes}`);
  console.log("MDD artifacts match the checked-out revision.");
}

try {
  if (execFileSync("git", ["rev-parse", "--show-prefix"], { encoding: "utf8" }).trim()) {
    throw new Error("Run the MDD quality check from the repository root.");
  }
  npmRun("mdd:validate");
  // Check the original artifacts before either command can overwrite drift.
  npmRun("mdd:check");
  requireVersionedArtifacts();
  npmRun("mdd:transform");
  requireVersionedArtifacts();
  npmRun("mdd:generate");
  requireVersionedArtifacts();
  npmRun("mdd:check");
  npmRun("mdd:test");
  console.log("MDD quality check passed.");
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
