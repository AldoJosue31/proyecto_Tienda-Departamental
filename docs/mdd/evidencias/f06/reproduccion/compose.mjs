import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createServer } from "node:net";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const project = "mdd-f06-inventory";
const [action, argument] = process.argv.slice(2);
const tempEnv = ".env.mdd-f06";
const support = "mdd-f06-inventory-auth:baseline";
const selected = ["servicio-inventario", "servicio-autenticacion"];
const baseline = "mdd-f06-inventory-app:baseline";

const docker = (...args) => execFileSync("docker", args, { encoding: "utf8" }).trim();
const list = (...args) => docker(...args).split(/\r?\n/).filter(Boolean);
const label = "label=com.docker.compose.project=";
const inspect = (kind, ids) => ids.length ? JSON.parse(docker(kind, "inspect", ...ids)) : [];
const resources = (name) => ({
  containers: inspect("container", list("ps", "-aq", "--filter", label + name)).map(container => ({
    id: container.Id,
    running: container.State.Running,
    name: container.Name,
    mounts: container.Mounts.map(mount => mount.Source).sort(),
  })).sort((a, b) => a.name.localeCompare(b.name)),
  volumes: inspect("volume", list("volume", "ls", "-q", "--filter", label + name)).map(volume => volume.Name).sort(),
  networks: inspect("network", list("network", "ls", "-q", "--filter", label + name)).map(network => network.Id).sort(),
});
const size = ({ containers, volumes, networks }) => ({
  containers: containers.length, volumes: volumes.length, networks: networks.length,
});
const compose = (...args) => execFileSync("docker", ["compose", "--progress", "plain", "-p", project, "--env-file", tempEnv,
  "-f", "compose.yaml", "-f", "../compose-f06.yaml", ...args], { stdio: "inherit" });

function override(image) {
  writeFileSync("../compose-f06.yaml", `services:
  servicio-autenticacion:
    image: ${support}
    ports: !override ["127.0.0.1:38601:3001"]
    networks: !override [auth-data, auth-internal, events-internal, edge]
  servicio-inventario:
    image: ${image}
    ports: !override ["127.0.0.1:38603:3003"]
    networks: !override [inventory-data, auth-internal, inventory-internal, events-internal, edge]
networks:
  edge:
    ipam:
      config:
        - subnet: 10.246.35.0/28
  auth-internal:
    ipam:
      config:
        - subnet: 10.246.32.0/28
  inventory-internal:
    ipam:
      config:
        - subnet: 10.246.33.0/28
  events-internal:
    ipam:
      config:
        - subnet: 10.246.34.0/28
`);
}

function verifyIsolation() {
  const stored = JSON.parse(readFileSync("../primary-before.json", "utf8"));
  const primary = resources("web");
  assert.deepEqual(primary, stored);
  const isolated = resources(project);
  const mainMounts = new Set(primary.containers.flatMap(container => container.mounts));
  assert.ok(isolated.containers.every(container => container.mounts.every(mount => !mainMounts.has(mount))));
  assert.ok(isolated.networks.every(network => !primary.networks.includes(network)));
  assert.ok(isolated.volumes.every(volume => !primary.volumes.includes(volume)));
  return { principalVerificado: true, principal: size(primary), aislado: size(isolated) };
}

switch (action) {
  case "setup": {
    const sha = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
    assert.equal(sha, "e5b6e2b829954fe18908f572c5c93fdb2b939921");
    assert.equal(path.basename(process.cwd()), "baseline");
    assert.ok([tempEnv, ".env", ".env.integration", "../primary-before.json"].every(file => !existsSync(file)));
    assert.deepEqual(size(resources(project)), { containers: 0, volumes: 0, networks: 0 });
    const subnets = inspect("network", list("network", "ls", "-q")).flatMap(net => net.IPAM.Config ?? []);
    assert.ok(subnets.every(net => !net.Subnet?.startsWith("10.246.")));
    for (const port of [38601, 38603]) {
      await new Promise((resolve, reject) => {
        const server = createServer();
        server.once("error", reject);
        server.listen(port, "127.0.0.1", () => server.close(resolve));
      });
    }
    writeFileSync("../primary-before.json", JSON.stringify(resources("web")) + "\n");
    execFileSync(process.execPath, ["scripts/setup-integration.mjs"], { stdio: "inherit" });
    const original = readFileSync(".env.integration", "utf8");
    const settings = { COMPOSE_PROJECT_NAME: project, DATA_NETWORK_PREFIX: "10.246", RABBITMQ_HOSTNAME: project + "-rabbit" };
    const values = original.split(/\r?\n/).filter(Boolean).map(line => {
      const key = line.slice(0, line.indexOf("="));
      return key in settings ? key + "=" + settings[key] : line;
    });
    // Cases drive expiration through the real commit path, outside the periodic sweep.
    values.push("INVENTORY_RESERVATION_SWEEP_SECONDS=300");
    writeFileSync(tempEnv, values.join("\n") + "\n", { mode: 0o600, flag: "wx" });
    const auth = docker("image", "inspect", "--format", "{{.Id}}", "web-servicio-autenticacion:latest");
    docker("image", "tag", auth, support);
    override(baseline);
    compose("config", "--quiet");
    console.log("Configuración aislada validada.");
    break;
  }
  case "baseline":
    verifyIsolation();
    compose("build", "servicio-inventario");
    compose("up", "--no-build", "--pull", "never", "--wait", "--wait-timeout", "120", ...selected);
    console.log(JSON.stringify(verifyIsolation()));
    break;
  case "activate": {
    assert.ok(["candidate", "mutated"].includes(argument));
    const isolated = verifyIsolation();
    assert.equal(isolated.aislado.containers, 5);
    const image = "mdd-f06-inventory-app:" + argument;
    override(image);
    compose("up", "--no-deps", "--no-build", "--pull", "never", "--wait", "--wait-timeout", "90", selected[0]);
    const actual = docker("container", "inspect", "--format", "{{.Image}}", project + "-" + selected[0] + "-1");
    assert.equal(actual, docker("image", "inspect", "--format", "{{.Id}}", image));
    console.log(JSON.stringify({ image: argument, id: actual }));
    break;
  }
  case "down": {
    const before = verifyIsolation();
    const images = Object.fromEntries([baseline, support, "mdd-f06-inventory-app:candidate", "mdd-f06-inventory-app:mutated",
      "postgres:16-alpine", "rabbitmq:4-management-alpine"].flatMap(image => {
      const ids = list("image", "ls", "-q", "--filter", "reference=" + image);
      return ids.length ? [[image, docker("image", "inspect", "--format", "{{.Id}}", image)]] : [];
    }));
    compose("down", "--volumes");
    const after = verifyIsolation();
    assert.deepEqual(after.aislado, { containers: 0, volumes: 0, networks: 0 });
    writeFileSync("../isolation.json", JSON.stringify({ before, after, images }, null, 2) + "\n");
    console.log(JSON.stringify({ before, after }));
    break;
  }
  default:
    throw Error("Usa setup, baseline, activate candidate|mutated o down.");
}
