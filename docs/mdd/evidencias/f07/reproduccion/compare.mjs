import path from "node:path";
import { fileURLToPath } from "node:url";
import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";

const evidence = process.argv[2] ?? fileURLToPath(new URL("../",import.meta.url));
const read = name => JSON.parse(readFileSync(path.join(evidence,name + ".json")));
function normalized(report) {
  const result = structuredClone(report.results);
  const {body,properties,socket} = result.publication;
  // The oracle established the SQL/AMQP/socket identities and timestamp ranges in each run.
  for (const o of [body,socket]) {
    o.eventId = "<outbox UUID>";
    o.occurredAt = "<outbox occurred_at>";
  }
  body.data.lastUpdatedAt = socket.lastUpdatedAt = "<stock updated_at>";
  properties.message_id = "<outbox UUID>";
  properties.timestamp = "<publish epoch seconds>";
  return result;
}
function differences(a,b,field="") {
  if (Object.is(a,b)) return [];
  if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return [{field,before:a,after:b}];
  return [...new Set([...Object.keys(a),...Object.keys(b)])].flatMap(k => differences(a[k],b[k],field+"/"+k));
}
const pairs = [
  ["baseline","candidate"],["baseline","oldProducer"],["baseline","oldReader"],["candidate","mutated"],
  ["baseline-controlled","candidate-controlled"],
];
const comparisons = pairs.map(([left,right]) => {
  const a=read(left), b=read(right);
  assert.equal(a.oracleSha256,b.oracleSha256);
  const delta = differences(normalized(a),normalized(b));
  const changes = delta.map(x => x.field);
  if (right.endsWith("-controlled")) assert.deepEqual(delta,[]);
  else if (right === "mutated") {
    assert.deepEqual(changes.filter(k => k !== "/recovery/confirmedAttempts"),["/topology/bindings/0/queue","/topology/bindings/1/queue"]);
  } else assert.ok(changes.every(k => k === "/recovery/confirmedAttempts"));
  return {left,right,oracle:a.oracleSha256,differences:delta};
});
writeFileSync(path.join(evidence,"comparacion.json"),JSON.stringify(comparisons,null,2)+"\n");
console.log(JSON.stringify(comparisons,null,2));
