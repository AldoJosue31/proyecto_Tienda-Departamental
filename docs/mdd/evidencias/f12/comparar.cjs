const { readFileSync, existsSync } = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
const [base] = process.argv.slice(2);
assert.ok(base, "Indica carpeta con v0, v1 y v2.");
const reports = ["observation.json", ...["04","05","07","08","09","10","11"].map(id => `perfiles/USR-${id}/efectos.json`)];
const count = value => value && typeof value === "object"
  ? Object.values(value).reduce((total, child) => total + count(child), 0) : 1;
function read(version,file) {
  const location = path.join(base,version,file);
  if (!existsSync(location)) return undefined;
  return JSON.parse(readFileSync(location,"utf8"), (key,value) => {
    if (key === "sku" && typeof value === "string") return value.replace(/^F10-[\da-f]{8}(-[A-Z]{3})$/i, "F10-FIXTURE$1");
    return value;
  });
}
function diff(left,right,field,result) {
  if (Object.is(left,right)) return;
  if (typeof left === "object" && left !== null && typeof right === "object" && right !== null &&
      Array.isArray(left) === Array.isArray(right)) {
    for (const key of [...new Set([...Object.keys(left),...Object.keys(right)])].sort()) {
      diff(left[key],right[key],field + "/" + key,result);
    }
    return;
  }
  result.push({field,before:left ?? null,after:right ?? null, beforePresent:left!==undefined,afterPresent:right!==undefined});
}
const pairs = [["v0","v1"],["v0","v2"],["v1","v2"]].map(([from,to]) => ({
  from,to,reports:reports.map(file => {
    const left=read(from,file), right=read(to,file);
    if(left===undefined || right===undefined) return {file,status:"BLOQUEADO",beforePresent:left!==undefined,afterPresent:right!==undefined};
    const differences=[];
    diff(left,right,"",differences);
    const intentional = from==="v0" && file.endsWith("USR-08/efectos.json") && differences.length===1 &&
      differences[0].field==="/ackVisible" && differences[0].before===false && differences[0].after===true;
    return {file,status:!differences.length?"EQUIVALENTE":intentional?"DIFERENCIA INTENCIONAL DE MANTENIMIENTO":"REVISAR DIFERENCIA",values:[count(left),count(right)],differences};
  })
}));
console.log(JSON.stringify(pairs,null,2));
