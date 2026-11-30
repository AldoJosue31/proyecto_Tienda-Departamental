const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");
const { readFileSync } = require("node:fs");
const path = require("node:path");

const [before, after] = process.argv.slice(2);
assert.ok(before && after, "Indica las carpetas de ejecución V1 y V2.");
const reports = ["observacion.json", ...["05", "07", "08", "09", "10"].map(id => `perfiles/USR-${id}/efectos.json`)];
const read = (directory, filename) => JSON.parse(readFileSync(path.join(directory, filename), "utf8"), (key, value) => {
  if (filename === "observacion.json" && key === "sku" && typeof value === "string") {
    return value.replace(/^F10-[\dA-F]{8}(-[A-Z]{3})$/, "F10-FIXTURE$1");
  }
  return value;
});
const browser = directory => {
  const result = read(directory, "browser.json");
  assert.equal(result.passed, true);
  assert.equal(result.checks.length, 2);
  return result.checks.map(({ name, status, passed }) => ({ name, status, passed }));
};
assert.deepEqual(browser(before), browser(after));
const fields = value => value && typeof value === "object"
  ? Object.values(value).reduce((total, child) => total + fields(child), 0) : 1;
const comparison = reports.map(report => {
  const expected = read(before, report);
  const actual = read(after, report);
  assert.deepEqual(actual, expected, report);
  return { report, values: fields(expected), sha256: createHash("sha256").update(JSON.stringify(expected)).digest("hex") };
});
console.log(JSON.stringify({ equal: true, browser: browser(after), comparison }, null, 2));
