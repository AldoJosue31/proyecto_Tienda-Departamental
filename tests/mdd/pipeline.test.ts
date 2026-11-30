import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";
import { afterEach, describe, expect, it, vi } from "vitest";
import { run } from "../../scripts/mdd/pipeline";

const repository = fileURLToPath(new URL("../../", import.meta.url));
const requireLocal = createRequire(import.meta.url);
const pims = ["M-01", "M-03", "M-05"].map((id) => `models/pim/${id}.json`);
const psms = ["M-01", "M-03", "M-05"].map((id) => `models/psm/${id}.json`);
const outputs = {
  stockEvent: "services/inventory-service/src/generated/stock-event.generated.ts",
  stockRules: "services/inventory-service/src/generated/stock-rules.generated.ts",
  pickPack: "services/logistics-service/src/generated/pick-pack.generated.ts",
  stockBinding: "services/realtime-service/src/generated/stock-binding.generated.ts",
};
const artifacts = [...psms, ...Object.values(outputs)];
const tempRoot = fs.realpathSync.native(os.tmpdir());
const roots: string[] = [];

function sha(bytes: Buffer | string): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function fixture(): string {
  const root = fs.mkdtempSync(path.join(tempRoot, "mdd-f04-"));
  roots.push(root);
  for (const file of pims) {
    fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
    fs.copyFileSync(path.join(repository, file), path.join(root, file));
  }
  return root;
}

afterEach(() => {
  vi.restoreAllMocks();
  for (const root of roots.splice(0)) {
    if (path.dirname(root) !== tempRoot || !path.basename(root).startsWith("mdd-f04-")) {
      throw new Error("La limpieza solo admite el directorio temporal de la prueba.");
    }
    fs.rmSync(root, { recursive: true, force: true });
  }
});

function invoke(root: string, command: Parameters<typeof run>[1]) {
  const out: string[] = [];
  const errors: string[] = [];
  const code = run(root, command, { out: (line) => out.push(line), error: (line) => errors.push(line) });
  return { code, out, errors };
}

function write(root: string, file: string, contents: string | Buffer): void {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, contents);
}

function read(root: string, file: string): Buffer {
  return fs.readFileSync(path.join(root, file));
}

function model(root: string, file: string) {
  return JSON.parse(read(root, file).toString("utf8"));
}

function writeModel(root: string, file: string, value: unknown) {
  write(root, file, JSON.stringify(value, null, 2) + "\n");
}

function generate(root: string): void {
  expect(invoke(root, "transform").errors).toEqual([]);
  expect(invoke(root, "generate").errors).toEqual([]);
  expect(invoke(root, "check").code).toBe(0);
}

function hashes(root: string, files = artifacts): Record<string, string> {
  return Object.fromEntries(files.map((file) => [file, sha(read(root, file))]));
}

function loadGenerated<T>(root: string, file: string): T {
  const { outputText, diagnostics } = ts.transpileModule(read(root, file).toString("utf8"), {
    fileName: file,
    reportDiagnostics: true,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  });
  expect(diagnostics).toEqual([]);
  const executable = file + ".cjs";
  write(root, executable, outputText);
  return requireLocal(path.join(root, executable)) as T;
}

const spec = fs.readFileSync(path.join(repository, "docs/mdd/ARQUITECTURA_MDD.md"), "utf8");
const examples = [...spec.matchAll(/```json\r?\n([\s\S]*?)```/g)].map(([, json]) => JSON.parse(json));

describe("CLI MDD · generación e inventario", () => {
  it("valida los seis ejemplos JSON de F03 como oráculos independientes del código", () => {
    const root = fixture();
    expect(examples).toHaveLength(6);
    generate(root);
    for (const example of examples) {
      const [level] = example.schema.split("/");
      const file = `models/${level}/${example.id}.json`;
      // INV-02 is a set. Section 9 prescribes sorting its four vocabulary codes.
      if (level === "psm" && example.id === "M-03") {
        expect(model(root, file)).toEqual({
          ...example,
          checks: { ...example.checks, "INV-02": [...example.checks["INV-02"]].sort() },
        });
      } else {
        expect(model(root, file)).toEqual(example);
      }
    }
    expect(invoke(root, "validate")).toMatchObject({ code: 0, out: [...pims, ...psms].map((file) => `valid ${file}`) });
  });

  it("admite validar con solo los PIM o un subconjunto de PSM, y genera sin PIM", () => {
    const root = fixture();
    expect(invoke(root, "validate")).toMatchObject({ code: 0, out: pims.map((file) => `valid ${file}`) });
    write(root, psms[0], read(repository, psms[0]));
    expect(invoke(root, "validate")).toMatchObject({ code: 0, out: [...pims, psms[0]].map((file) => `valid ${file}`) });
    expect(invoke(root, "generate")).toMatchObject({ code: 2, errors: [expect.stringContaining(psms[1]), expect.stringContaining(psms[2])] });
    expect(fs.existsSync(path.join(root, "services"))).toBe(false);
    expect(invoke(root, "transform").code).toBe(0);
    for (const file of pims) fs.unlinkSync(path.join(root, file));
    expect(invoke(root, "generate").code).toBe(0);
    expect(hashes(root)).toEqual(hashes(repository));
    expect(invoke(root, "check").code).toBe(2);
  });

  it("repite las etapas en raíces físicas distintas y conserva los siete SHA-256 con PIM CRLF", () => {
    const first = fixture();
    const second = fixture();
    for (const file of pims) write(second, file, read(second, file).toString("utf8").replace(/\r?\n/g, "\r\n"));
    generate(first);
    generate(second);
    expect(hashes(first)).toEqual(hashes(second));
    for (const file of artifacts) {
      const bytes = read(second, file);
      const text = bytes.toString("utf8");
      expect(text).not.toMatch(/\r|^\uFEFF|\n\n$|\d{4}-\d{2}-\d{2}T|[a-f0-9]{8}-[a-f0-9-]{27}/i);
      expect(text).not.toContain(first);
      expect(text).not.toContain(second);
      expect(text.endsWith("\n")).toBe(true);
    }
    const locate = (file: string) => fs.statSync(path.join(first, file)).mtimeMs;
    const before = artifacts.map(locate);
    expect(invoke(first, "transform").out).toEqual(psms.map((f) => `unchanged ${f}`));
    expect(invoke(first, "generate").out).toHaveLength(4);
    expect(artifacts.map(locate)).toEqual(before);
    expect(hashes(first)).toEqual(hashes(second));
  });

  it("informa changed, missing y extra con hashes y conserva los bytes de disco", () => {
    const root = fixture();
    generate(root);
    write(root, psms[0], "{JSON alterado");
    fs.appendFileSync(path.join(root, outputs.stockRules), "// edición manual\n");
    fs.unlinkSync(path.join(root, outputs.pickPack));
    const extraPsm = "models/psm/otro.json";
    const extraTs = "services/realtime-service/src/generated/otro.generated.ts";
    write(root, extraPsm, "{}\n");
    write(root, extraTs, "// resto\n");
    const before = hashes(root, [psms[0], outputs.stockRules, extraPsm, extraTs]);
    const result = invoke(root, "check");
    expect(result).toMatchObject({ code: 1, errors: [] });
    expect(result.out).toEqual(expect.arrayContaining([
      `changed ${psms[0]} esperado=${sha(read(repository, psms[0]))} observado=${before[psms[0]]}`,
      `changed ${outputs.stockRules} esperado=${sha(read(repository, outputs.stockRules))} observado=${before[outputs.stockRules]}`,
      `missing ${outputs.pickPack} esperado=${sha(read(repository, outputs.pickPack))} observado=-`,
      `extra ${extraPsm} esperado=- observado=${before[extraPsm]}`,
      `extra ${extraTs} esperado=- observado=${before[extraTs]}`,
    ]));
    expect(hashes(root, Object.keys(before))).toEqual(before);
    expect(fs.existsSync(path.join(root, outputs.pickPack))).toBe(false);
    expect(invoke(root, "validate")).toMatchObject({ code: 2, errors: expect.arrayContaining([expect.stringContaining(`${extraPsm} / [extra]`)]) });
    for (const file of [extraPsm, extraTs]) fs.unlinkSync(path.join(root, file));
    generate(root);
    expect(hashes(root)).toEqual(hashes(repository));
  });

  it("distingue un PSM válido pero obsoleto de una entrada inválida", () => {
    const root = fixture();
    generate(root);
    const source = model(root, pims[1]);
    source.low[1] = "lt";
    writeModel(root, pims[1], source);
    expect(invoke(root, "validate").code).toBe(0);
    const old = hashes(root);
    const result = invoke(root, "check");
    expect(result.code).toBe(1);
    expect(result.out.filter((line) => line.startsWith("changed")).map((line) => line.split(" ")[1]))
      .toEqual([psms[1], outputs.stockRules]);
    expect(hashes(root)).toEqual(old);
  });

  it("detecta una entrada variable entre las dos ejecuciones limpias del check", () => {
    const root = fixture();
    generate(root);
    const source = model(root, pims[1]);
    source.low[1] = "lt";
    const original = fs.readFileSync;
    const target = path.join(root, pims[1]);
    let reads = 0;
    const guarded = vi.spyOn(fs, "readFileSync").mockImplementation((...args) => {
      if (args[0] === target && ++reads === 2) return Buffer.from(JSON.stringify(source));
      return original(...args);
    });
    const result = invoke(root, "check");
    guarded.mockRestore();
    expect(result).toMatchObject({
      code: 1,
      errors: [
        expect.stringContaining(`${psms[1]} / [nondeterministic]`),
        expect.stringContaining(`${outputs.stockRules} / [nondeterministic]`),
      ],
    });
    expect(hashes(root)).toEqual(hashes(repository));
  });

  it("rechaza IDs intercambiados, JSON malformado y claves duplicadas sin alterar salidas", () => {
    const root = fixture();
    generate(root);
    const old = hashes(root);
    write(root, pims[0], read(root, pims[1]));
    const duplicate = JSON.stringify(model(root, pims[1])).replace('"INV-07":', '"INV-07":"atomicStockEvents","INV-0\\u0037":');
    write(root, pims[1], duplicate);
    write(root, pims[2], "{");
    const result = invoke(root, "transform");
    expect(result).toMatchObject({
      code: 2,
      out: [],
      errors: expect.arrayContaining([
        expect.stringContaining("M-01 models/pim/M-01.json /id [model_identity]"),
        expect.stringContaining("M-01 models/pim/M-01.json /rf [model_identity]"),
        expect.stringContaining("M-03 models/pim/M-03.json /rules/INV-07 [duplicate_key]"),
        expect.stringContaining("M-05 models/pim/M-05.json / [invalid_json]"),
      ]),
    });
    expect(hashes(root)).toEqual(old);
  });

  it("aborta todo el lote si un TS preexistente carece de marca de propiedad", () => {
    const root = fixture();
    generate(root);
    const desc = model(root, psms[1]);
    desc.dtoBounds.quantity[1] = 10;
    writeModel(root, psms[1], desc);
    write(root, outputs.stockBinding, "// propiedad externa\n");
    const old = hashes(root);
    expect(invoke(root, "generate")).toMatchObject({ code: 3, out: [], errors: [expect.stringContaining(`${outputs.stockBinding} / [ownership]`)] });
    expect(hashes(root)).toEqual(old);
  });

  it("protege el catálogo frente a directorios que apuntan fuera de la raíz", () => {
    const root = fixture();
    const outside = fixture();
    expect(invoke(root, "transform").code).toBe(0);
    const dir = path.join(root, path.posix.dirname(outputs.stockEvent));
    fs.mkdirSync(path.dirname(dir), { recursive: true });
    fs.symlinkSync(outside, dir, process.platform === "win32" ? "junction" : "dir");
    expect(invoke(root, "generate")).toMatchObject({ code: 3, out: [], errors: [expect.stringContaining("[unsafe_path]")] });
    expect(fs.readdirSync(outside)).toEqual(["models"]);
  });

  it("rechaza un bloqueo activo de check, transform y generate", () => {
    const root = fixture();
    const identity = process.platform === "win32" ? root.toLowerCase() : root;
    const lock = path.join(os.tmpdir(), `mdd-v1-${sha(identity)}.lock`);
    const handle = fs.openSync(lock, "wx");
    try {
      for (const command of ["check", "transform", "generate"] as const) {
        expect(invoke(root, command)).toMatchObject({ code: 3, out: [], errors: [expect.stringContaining("[locked]")] });
      }
      expect(invoke(root, "validate").code).toBe(0);
    } finally {
      fs.closeSync(handle);
      fs.unlinkSync(lock);
    }
  });

  it("propaga el código del CLI para argumento desconocido, entrada inválida y deriva", () => {
    const root = fixture();
    const cli = (command: string) => spawnSync(
      process.execPath,
      [requireLocal.resolve("tsx/cli"), path.join(repository, "scripts/mdd/cli.ts"), command],
      { cwd: root, encoding: "utf8" },
    );
    const unknown = cli("incorrecto");
    expect(unknown.status, unknown.stderr).toBe(2);
    expect(unknown.stderr).toContain("[invalid_argument]");
    const drift = cli("check");
    expect(drift.status).toBe(1);
    expect(drift.stdout).toContain(`missing ${psms[0]}`);
    const invalid = cli("generate");
    expect(invalid.status).toBe(2);
    expect(invalid.stderr).toContain("[missing_input]");
  });
});

describe("publicación del lote", () => {
  function changedPim(root: string, pilotIndex: number): void {
    const file = pims[pilotIndex];
    const source = model(root, file);
    if (pilotIndex === 0) source.operations[1][1] = "PENDING";
    else source.low[1] = "lt";
    writeModel(root, file, source);
  }

  it("conserva todos los destinos tras un fallo de permisos simulado en preparación", () => {
    const root = fixture();
    generate(root);
    changedPim(root, 0);
    changedPim(root, 1);
    const before = hashes(root);
    const original = fs.openSync;
    const guarded = vi.spyOn(fs, "openSync").mockImplementation((...args) => {
      if (String(args[0]).includes("M-03.json.mdd-")) throw Object.assign(new Error(), { code: "EACCES" });
      return original(...args);
    });
    const result = invoke(root, "transform");
    guarded.mockRestore();
    expect(result).toMatchObject({ code: 3, out: [], errors: [expect.stringContaining("[prepare] Error de E/S (EACCES)")] });
    expect(hashes(root)).toEqual(before);
    expect(fs.readdirSync(path.join(root, "models/psm"))).toEqual(["M-01.json", "M-03.json", "M-05.json"]);
  });

  it("restaura el primer destino cuando falla el siguiente reemplazo y permite reintentar", () => {
    const root = fixture();
    generate(root);
    changedPim(root, 0);
    changedPim(root, 1);
    const before = hashes(root);
    const original = fs.renameSync;
    const guarded = vi.spyOn(fs, "renameSync").mockImplementation((source, target) => {
      if (String(source).endsWith(".tmp") && String(target).endsWith("M-03.json")) {
        throw Object.assign(new Error(), { code: "EPERM" });
      }
      return original(source, target);
    });
    const result = invoke(root, "transform");
    guarded.mockRestore();
    expect(result).toMatchObject({ code: 3, out: [], errors: [expect.stringContaining("[replace] Error de E/S (EPERM)")] });
    expect(hashes(root)).toEqual(before);
    expect(fs.readdirSync(path.join(root, "models/psm"))).toEqual(["M-01.json", "M-03.json", "M-05.json"]);
    generate(root);
    expect(hashes(root)[psms[0]]).not.toBe(before[psms[0]]);
  });
});

describe("mutaciones temporales con ejecución de los módulos emitidos", () => {
  it("M-01 cambia PACKING → SHIPPED de permitido a illegalEdge al trasladar PP-T02", () => {
    const base = fixture();
    generate(base);
    const changed = fixture();
    const source = model(changed, pims[0]);
    source.operations[1][1] = "PENDING";
    writeModel(changed, pims[0], source);
    generate(changed);

    type Policy = typeof import("../../services/logistics-service/src/generated/pick-pack.generated");
    const facts: Parameters<Policy["evaluateChangeStatus"]>[0] = {
      from: "PACKING", to: "SHIPPED", actorRole: "ADMIN", actorId: "actor",
      courierId: "courier", deliveryAddress: "dirección", expectedVersion: 1, actualVersion: 1,
    };
    expect(loadGenerated<Policy>(base, outputs.pickPack).evaluateChangeStatus(facts)).toBeNull();
    expect(loadGenerated<Policy>(changed, outputs.pickPack).evaluateChangeStatus(facts)).toBe("illegalEdge");
    expect(hashes(base)[outputs.pickPack]).not.toBe(hashes(changed)[outputs.pickPack]);
  });

  it("M-03 cambia true → false con saldo disponible igual al umbral al usar lt", () => {
    const base = fixture();
    generate(base);
    const changed = fixture();
    const source = model(changed, pims[1]);
    source.low[1] = "lt";
    writeModel(changed, pims[1], source);
    generate(changed);

    type Rules = typeof import("../../services/inventory-service/src/generated/stock-rules.generated");
    const baseline = loadGenerated<Rules>(base, outputs.stockRules);
    const variation = loadGenerated<Rules>(changed, outputs.stockRules);
    expect(baseline.isLowStock(baseline.availableStock(7, 2), 5)).toBe(true);
    expect(variation.isLowStock(variation.availableStock(7, 2), 5)).toBe(false);
    expect(hashes(base)[outputs.stockRules]).not.toBe(hashes(changed)[outputs.stockRules]);
  });

  it("M-05 cambia cola y DLQ en un canal instrumentado y conserva el contrato publicado", async () => {
    const base = fixture();
    generate(base);
    const changed = fixture();
    const source = model(changed, pims[2]);
    source.subscription[2] = "inventory-stock-prueba";
    writeModel(changed, pims[2], source);
    generate(changed);
    type Binding = (typeof import("../../services/realtime-service/src/generated/stock-binding.generated"))["STOCK_BINDING"];
    const channel = {
      assertExchange: vi.fn(), assertQueue: vi.fn(), bindQueue: vi.fn(), consume: vi.fn(),
    };
    async function connect(binding: Binding) {
      const { queue, dlq, exchange, dlx, exchangeType, durable, routingKey, noAck } = binding;
      await channel.assertExchange(exchange, exchangeType, { durable });
      await channel.assertExchange(dlx, exchangeType, { durable });
      await channel.assertQueue(dlq, { durable });
      await channel.bindQueue(dlq, dlx, routingKey);
      await channel.assertQueue(queue, { durable, arguments: { "x-dead-letter-exchange": dlx } });
      await channel.bindQueue(queue, exchange, routingKey);
      await channel.consume(queue, { noAck });
    }
    await connect(loadGenerated<{ STOCK_BINDING: Binding }>(base, outputs.stockBinding).STOCK_BINDING);
    expect(channel.consume).toHaveBeenCalledWith("realtime.inventory-stock.v1", { noAck: false });
    vi.clearAllMocks();
    await connect(loadGenerated<{ STOCK_BINDING: Binding }>(changed, outputs.stockBinding).STOCK_BINDING);
    const queue = "realtime.inventory-stock-prueba.v1";
    expect(channel.assertQueue.mock.calls.map(([name]) => name)).toEqual([`${queue}.dlq`, queue]);
    expect(channel.bindQueue.mock.calls).toEqual([
      [`${queue}.dlq`, "departamental.events.dlx", "inventory.stock.changed.v1"],
      [queue, "departamental.events", "inventory.stock.changed.v1"],
    ]);
    expect(channel.consume.mock.calls).toEqual([[queue, { noAck: false }]]);
    expect(hashes(base)[outputs.stockBinding]).not.toBe(hashes(changed)[outputs.stockBinding]);
    expect(hashes(base)[outputs.stockEvent]).toBe(hashes(changed)[outputs.stockEvent]);
  });
});
