const fs = require("node:fs");
const path = require("node:path");
const { execFileSync } = require("node:child_process");

const directory = "services/logistics-service/src/shipments";
const root = path.resolve(__dirname, "../../../..");
const ts = require(path.join(root, "services/logistics-service/node_modules/typescript"));
const revision = process.argv[2];
const files = ["shipments.service.ts", "shipments.mapping.ts"].map((file) => `${directory}/${file}`);

function read(file) {
  if (!revision) {
    const absolute = path.join(root, file);
    return fs.existsSync(absolute) ? fs.readFileSync(absolute, "utf8") : null;
  }
  const listed = execFileSync("git", ["ls-tree", "--name-only", revision, "--", file], { cwd: root, encoding: "utf8" });
  return listed.trim() ? execFileSync("git", ["show", `${revision}:${file}`], { cwd: root, encoding: "utf8" }) : null;
}

function control(node) {
  return ts.isIfStatement(node) || ts.isConditionalExpression(node) || ts.isIterationStatement(node, false)
    || ts.isSwitchStatement(node) || ts.isCatchClause(node);
}

const shortCircuit = new Set([ts.SyntaxKind.AmpersandAmpersandToken, ts.SyntaxKind.BarBarToken, ts.SyntaxKind.QuestionQuestionToken]);
const functions = [];
const sourceFiles = [];
let locationChecks = 0;
for (const file of files) {
  const code = read(file);
  if (code === null) continue;
  const source = ts.createSourceFile(file, code, ts.ScriptTarget.Latest, true);
  sourceFiles.push(file);

  function visit(node) {
    if ((ts.isMethodDeclaration(node) || ts.isFunctionDeclaration(node)) && node.body) {
      let decisions = 0;
      let depth = 0;
      function scan(child, nesting) {
        const nested = nesting + Number(control(child));
        depth = Math.max(depth, nested);
        if ((control(child) && !ts.isSwitchStatement(child)) || ts.isCaseClause(child)
          || (ts.isBinaryExpression(child) && shortCircuit.has(child.operatorToken.kind))) decisions++;
        if (ts.isBinaryExpression(child) && child.operatorToken.kind === ts.SyntaxKind.EqualsEqualsEqualsToken
          && ts.isPropertyAccessExpression(child.left) && child.left.name.text === "last_latitude"
          && child.right.kind === ts.SyntaxKind.NullKeyword) locationChecks++;
        ts.forEachChild(child, (subtree) => scan(subtree, nested));
      }
      scan(node.body, 0);
      const line = (offset) => source.getLineAndCharacterOfPosition(offset).line + 1;
      functions.push({
        file, name: node.name.getText(source), decisions, cyclomatic: decisions + 1, depth,
        lines: line(node.end) - line(node.getStart(source)) + 1,
      });
      return;
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
}

const summarize = (entries) => ({
  functions: entries.length,
  decisions: entries.reduce((sum, entry) => sum + entry.decisions, 0),
  maxCyclomatic: Math.max(...entries.map((entry) => entry.cyclomatic)),
  maxDepth: Math.max(...entries.map((entry) => entry.depth)),
  maxFunctionLines: Math.max(...entries.map((entry) => entry.lines)),
});
console.log(JSON.stringify({
  typescript: ts.version, files: sourceFiles, scope: summarize(functions),
  service: summarize(functions.filter(({ file }) => file.endsWith(".service.ts"))),
  locationChecks, functions,
}, null, 2));
