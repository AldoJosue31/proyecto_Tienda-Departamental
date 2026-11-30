import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const [output, reference] = process.argv.slice(2);
const docker = (...args) => execFileSync("docker", args, { encoding: "utf8" }).trim();
const list = (...args) => docker(...args).split(/\r?\n/).filter(Boolean).sort();
const label = name => "label=com.docker.compose.project=" + name;
const digest = text => createHash("sha256").update(text).digest("hex");
const ids = list("ps", "-aq", "--filter", label("web"));
assert.ok(ids.length);
const containers = JSON.parse(docker("inspect", ...ids)).map(c => ({
  id: c.Id, name: c.Name, running: c.State.Running, started: c.State.StartedAt, image: c.Image,
  mounts: c.Mounts.map(m => digest(m.Source)).sort(), networks: Object.values(c.NetworkSettings.Networks).map(n => n.NetworkID).sort(),
})).sort((a,b) => a.name.localeCompare(b.name));
const networks = list("network", "ls", "--no-trunc", "--format", "{{.ID}} {{.Name}}", "--filter", label("web"));
const volumes = list("volume", "ls", "-q", "--filter", label("web"));
const inventoryDb = containers.find(c => c.name === "/web-inventory-postgres-1").id;
const sql = query => docker("exec", inventoryDb, "psql", "-XAtq", "-v", "ON_ERROR_STOP=1", "-U", "inventory_service", "-d", "inventory_service", "-c", query);
const tables = sql("SELECT tablename FROM pg_tables WHERE schemaname='public' ORDER BY 1").split(/\r?\n/);
assert.ok(tables.every(t => /^[a-z_]+$/.test(t)));
const inventoryDigest = digest(sql(tables.map(t => "SELECT '" + t + "' AS tbl, count(*), md5(string_agg(md5(to_jsonb(r)::text), '' ORDER BY md5(to_jsonb(r)::text))) FROM " + t + " r").join(" UNION ALL ") + " ORDER BY tbl"));
const temporary = [
  list("ps","-aq","--filter",label("mdd-f07-rf13")),
  list("network","ls","-q","--filter",label("mdd-f07-rf13")),
  list("volume","ls","-q","--filter",label("mdd-f07-rf13")),
];
assert.deepEqual(temporary, [[],[],[]]);
const state = {containers, networks, volumes, inventoryDigest, tables, temporary};
writeFileSync(output, JSON.stringify(state, null, 2) + "\n");
if (reference) assert.deepEqual(state, JSON.parse(readFileSync(reference)));
console.log("web", containers.length, volumes.length, networks.length, "huella Inventory", inventoryDigest);
