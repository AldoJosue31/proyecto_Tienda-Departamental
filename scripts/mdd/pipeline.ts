import { createHash, randomUUID } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import * as logistics from "../../models/metamodels/M-01";
import * as inventory from "../../models/metamodels/M-03";
import * as stockEvent from "../../models/metamodels/M-05";
import {
  compare, generatedHeader, InvalidModel, issue, pilotIds,
  type Issue, type Level, type PilotId,
} from "../../models/metamodels/common";
import * as logisticsM2M from "../../models/transformations/M-01.m2m";
import * as logisticsM2T from "../../models/transformations/M-01.m2t";
import * as inventoryM2M from "../../models/transformations/M-03.m2m";
import * as inventoryM2T from "../../models/transformations/M-03.m2t";
import * as stockEventM2M from "../../models/transformations/M-05.m2m";
import * as stockEventM2T from "../../models/transformations/M-05.m2t";

const catalog = {
  "M-01": { ...logistics, toPsm: logisticsM2M.toPsm, emit: logisticsM2T.emit, outputs: [logisticsM2T.outputPath] },
  "M-03": { ...inventory, toPsm: inventoryM2M.toPsm, emit: inventoryM2T.emit, outputs: [inventoryM2T.outputPath] },
  "M-05": { ...stockEvent, toPsm: stockEventM2M.toPsm, emit: stockEventM2T.emit, outputs: [stockEventM2T.producerPath, stockEventM2T.consumerPath] },
} as const;

export const commands = ["validate", "transform", "generate", "check"] as const;
type Command = (typeof commands)[number];
type Bytes = Map<string, Buffer>;

interface Reporter {
  out(message: string): void;
  error(message: string): void;
}

interface Diagnostic extends Issue {
  file: string;
  pilot: PilotId | "-";
}
class PipelineError extends Error {
  constructor(readonly exitCode: 2 | 3, readonly diagnostics: Diagnostic[]) {
    super(diagnostics[0]?.message);
  }
}

const modelPath = (level: Level, id: PilotId) => `models/${level}/${id}.json`;
const owners = new Map<string, PilotId>(pilotIds.flatMap((id) => catalog[id].outputs.map((file) => [file, id])));
const psmPaths = new Set(pilotIds.map((id) => modelPath("psm", id)));
const generatedDirs = new Set([...owners.keys()].map((file) => path.posix.dirname(file)));
const expectedPaths = new Set([...psmPaths, ...owners.keys()]);
const sortedPaths = [...expectedPaths].sort(compare);

function pilotOf(file: string): PilotId | "-" {
  return owners.get(file) ?? pilotIds.find((id) => ["pim", "psm"].some((level) => file === `models/${level}/${id}.json`)) ?? "-";
}

function fail(exitCode: 2 | 3, file: string, code: string, message: string): never {
  throw new PipelineError(exitCode, [{ file, pilot: pilotOf(file), ...issue([], code, message) }]);
}

function systemCode(error: unknown): string | undefined {
  return (error as NodeJS.ErrnoException | undefined)?.code;
}

function io<T>(file: string, code: string, operation: () => T): T {
  try {
    return operation();
  } catch (error) {
    if (error instanceof PipelineError) throw error;
    fail(3, file, code, `Error de E/S (${systemCode(error) ?? "sin código"}).`);
  }
}

function entry(file: string, fullPath: string): fs.Stats | undefined {
  return io(file, "stat", () => {
    try {
      return fs.lstatSync(fullPath);
    } catch (error) {
      if (systemCode(error) === "ENOENT") return undefined;
      throw error;
    }
  });
}

// Refuse links and junctions at every component below the physical root.
function directory(root: string, relative: string, created?: string[]): boolean {
  let current = root;
  for (const segment of relative.split("/")) {
    current = path.join(current, segment);
    const info = entry(relative, current);
    if (!info && created) {
      io(relative, "mkdir", () => fs.mkdirSync(current));
      created.push(path.relative(root, current).split(path.sep).join("/"));
    } else if (!info) {
      return false;
    } else if (!info.isDirectory()) {
      fail(3, relative, "unsafe_path", "Se esperaba un directorio físico dentro del repositorio.");
    }
  }
  return true;
}

function read(root: string, file: string): Buffer | undefined {
  if (!directory(root, path.posix.dirname(file))) return undefined;
  const fullPath = path.join(root, file);
  const info = entry(file, fullPath);
  if (!info) return undefined;
  if (!info.isFile()) fail(3, file, "unsafe_path", "Se esperaba un archivo regular dentro del repositorio.");
  return io(file, "read", () => fs.readFileSync(fullPath));
}

function load(root: string, file: string, bytes: Buffer | undefined = read(root, file)): unknown {
  if (!bytes) fail(2, file, "missing_input", "Falta el modelo obligatorio.");
  let text: string;
  let model: unknown;
  try {
    // Keep a BOM visible to JSON.parse and reject invalid UTF-8, including in JSON strings.
    text = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(bytes);
    model = JSON.parse(text) as unknown;
  } catch {
    fail(2, file, "invalid_json", "Se esperaba un documento JSON UTF-8 sin BOM.");
  }
  const repeated = repeatedKeys(text);
  if (repeated.length) {
    throw new PipelineError(2, repeated.map((entry) => ({ ...entry, file, pilot: pilotOf(file) })));
  }
  return model;
}

function repeatedKeys(text: string): Issue[] {
  // JSON.parse already verified the grammar. This walk only checks names it would silently overwrite.
  type Frame =
    | { path: (string | number)[]; keys: Set<string>; current: string }
    | { path: (string | number)[]; index: number };
  const stack: Frame[] = [];
  const issues: Issue[] = [];
  const tokens = /("(?:[^"\\]|\\[\s\S])*")(?:\s*(:))?|[{}\[\],]/g;
  for (const [token, string, colon] of text.matchAll(tokens)) {
    const frame = stack.at(-1);
    if (token === "{" || token === "[") {
      const path = frame ? [...frame.path, "index" in frame ? frame.index : frame.current] : [];
      stack.push(token === "{" ? { path, keys: new Set(), current: "" } : { path, index: 0 });
    } else if (token === "}" || token === "]") {
      stack.pop();
    } else if (token === "," && frame && "index" in frame) {
      frame.index++;
    } else if (colon && frame && "keys" in frame) {
      const key = JSON.parse(string) as string;
      if (frame.keys.has(key)) issues.push(issue([...frame.path, key], "duplicate_key", "Propiedad JSON repetida."));
      frame.keys.add(key);
      frame.current = key;
    }
  }
  return issues;
}

function collect(action: (id: PilotId) => void, fileFor: (id: PilotId) => string, diagnostics: Diagnostic[]): void {
  for (const id of pilotIds) {
    try {
      action(id);
    } catch (error) {
      if (error instanceof InvalidModel) {
        diagnostics.push(...error.issues.map((entry) => ({ ...entry, file: fileFor(id), pilot: id })));
      } else if (error instanceof PipelineError && error.exitCode === 2) {
        diagnostics.push(...error.diagnostics);
      } else {
        throw error;
      }
    }
  }
}

function requireValid(diagnostics: Diagnostic[]): void {
  if (diagnostics.length) throw new PipelineError(2, diagnostics);
}

function canonicalJson(value: unknown): string {
  const sorted = (_key: string, nested: unknown) => {
    if (nested === null || typeof nested !== "object" || Array.isArray(nested)) return nested;
    return Object.fromEntries(Object.entries(nested).sort(([a], [b]) => compare(a, b)));
  };
  return JSON.stringify(value, sorted, 2) + "\n";
}

function extras(root: string, dir: string, suffix: string): string[] {
  if (!directory(root, dir)) return [];
  return io(dir, "inventory", () => fs.readdirSync(path.join(root, dir)))
    .filter((name) => name.endsWith(suffix))
    .map((name) => `${dir}/${name}`)
    .filter((file) => !expectedPaths.has(file))
    .sort(compare);
}

function validate(root: string, reporter: Reporter): void {
  const diagnostics: Diagnostic[] = [];
  const valid: string[] = [];
  collect((id) => {
    const file = modelPath("pim", id);
    catalog[id].validatePim(load(root, file));
    valid.push(file);
  }, (id) => modelPath("pim", id), diagnostics);
  collect((id) => {
    const file = modelPath("psm", id);
    const bytes = read(root, file);
    if (bytes !== undefined) {
      catalog[id].validatePsm(load(root, file, bytes));
      valid.push(file);
    }
  }, (id) => modelPath("psm", id), diagnostics);
  for (const file of extras(root, "models/psm", ".json")) {
    diagnostics.push({ file, pilot: "-", ...issue([], "extra", "PSM fuera del catálogo.") });
  }
  requireValid(diagnostics);
  for (const file of valid.sort(compare)) reporter.out(`valid ${file}`);
}

function transform(root: string, alsoEmit: boolean): Bytes {
  const artifacts: Bytes = new Map();
  const diagnostics: Diagnostic[] = [];
  collect((id) => {
    const psm = catalog[id].toPsm(load(root, modelPath("pim", id)));
    artifacts.set(modelPath("psm", id), Buffer.from(canonicalJson(psm)));
    if (alsoEmit) addCode(artifacts, id, psm);
  }, (id) => modelPath("pim", id), diagnostics);
  requireValid(diagnostics);
  return artifacts;
}

function addCode(artifacts: Bytes, id: PilotId, model: unknown): void {
  const outputs = new Map(Object.entries(catalog[id].emit(model)));
  for (const file of catalog[id].outputs) {
    const code = outputs.get(file);
    if (!code || !code.startsWith(generatedHeader(id)[0] + "\n")) {
      fail(2, file, "mapping", "El emisor no produjo la salida prevista con su marcador de origen.");
    }
    artifacts.set(file, Buffer.from(code));
    outputs.delete(file);
  }
  if (outputs.size) fail(2, modelPath("psm", id), "mapping", "El emisor produjo una ruta fuera de su catálogo.");
}

function generate(root: string): Bytes {
  const artifacts: Bytes = new Map();
  const diagnostics: Diagnostic[] = [];
  collect((id) => {
    addCode(artifacts, id, load(root, modelPath("psm", id)));
  }, (id) => modelPath("psm", id), diagnostics);
  for (const file of extras(root, "models/psm", ".json")) {
    diagnostics.push({ file, pilot: "-", ...issue([], "extra", "PSM fuera del catálogo.") });
  }
  requireValid(diagnostics);
  for (const dir of generatedDirs) {
    const extra = extras(root, dir, ".generated.ts")[0];
    if (extra) fail(3, extra, "extra", "Artefacto fuera del catálogo. Resuélvelo antes de regenerar.");
  }
  return artifacts;
}

function hash(bytes: Buffer | string): string {
  return createHash("sha256").update(bytes).digest("hex");
}

function check(root: string, reporter: Reporter): 0 | 1 {
  const first = transform(root, true);
  const second = transform(root, true);
  const inventory = new Set([
    ...sortedPaths, ...extras(root, "models/psm", ".json"),
    ...[...generatedDirs].flatMap((dir) => extras(root, dir, ".generated.ts")),
  ]);
  let drift = false;
  for (const file of [...inventory].sort(compare)) {
    const expected = first.get(file);
    const repeated = second.get(file);
    const actual = read(root, file);
    if (expectedPaths.has(file) && (!expected || !repeated?.equals(expected))) {
      reporter.error(`check ${pilotOf(file)} ${file} / [nondeterministic] esperado=${expected ? hash(expected) : "-"} observado=${repeated ? hash(repeated) : "-"}`);
      drift = true;
    } else if (!expected || !actual?.equals(expected)) {
      const status = !expected ? "extra" : !actual ? "missing" : "changed";
      reporter.out(`${status} ${file} esperado=${expected ? hash(expected) : "-"} observado=${actual ? hash(actual) : "-"}`);
      drift = true;
    } else {
      reporter.out(`ok ${file} sha256=${hash(expected)}`);
    }
  }
  return drift ? 1 : 0;
}

function withLock<T>(root: string, action: () => T): T {
  const identity = process.platform === "win32" ? root.toLowerCase() : root;
  const lock = path.join(os.tmpdir(), `mdd-v1-${hash(identity)}.lock`);
  const lockName = path.basename(lock);
  const handle = io(lockName, "lock", () => {
    try {
      return fs.openSync(lock, "wx", 0o600);
    } catch (error) {
      if (systemCode(error) === "EEXIST") {
        fail(3, lockName, "locked", "Otra ejecución MDD posee el bloqueo de esta raíz.");
      }
      throw error;
    }
  });
  try {
    io(lockName, "lock_write", () => fs.writeFileSync(handle, `${process.pid}\n`));
    return action();
  } finally {
    io(lockName, "lock_release", () => {
      try {
        fs.closeSync(handle);
      } finally {
        fs.unlinkSync(lock);
      }
    });
  }
}

interface PendingWrite {
  file: string;
  bytes: Buffer;
  existing: Buffer | undefined;
  destination: string;
  temporary: string;
  backup: string;
  prepared: boolean;
  backedUp: boolean;
  replaced: boolean;
}

function publish(root: string, artifacts: Bytes, reporter: Reporter): void {
  const pending: PendingWrite[] = [];
  const created: string[] = [];
  const cleanup: Diagnostic[] = [];
  const statuses: string[] = [];

  // Preflight every final destination before making directories or preparing temporaries.
  for (const [file, bytes] of [...artifacts].sort(([a], [b]) => compare(a, b))) {
    if (!expectedPaths.has(file)) fail(3, file, "ownership", "Destino fuera del catálogo de salidas.");
    const existing = read(root, file);
    const id = owners.get(file);
    if (id && existing && existing.toString("utf8").split(/\r?\n/, 1)[0] !== generatedHeader(id)[0]) {
      fail(3, file, "ownership", "El TypeScript existente carece del marcador MDD de esta ruta.");
    }
    if (existing?.equals(bytes)) {
      statuses.push(`unchanged ${file}`);
    } else {
      const destination = path.join(root, file);
      const suffix = `.mdd-${randomUUID()}`;
      pending.push({
        file, bytes, existing, destination, temporary: destination + suffix + ".tmp", backup: destination + suffix + ".bak",
        prepared: false, backedUp: false, replaced: false,
      });
      statuses.push(`written ${file}`);
    }
  }

  function recover(file: string, code: string, operation: () => void, message: string): void {
    try {
      operation();
    } catch (error) {
      cleanup.push({ file, pilot: pilotOf(file), ...issue([], code, `${message} (${systemCode(error) ?? "sin código"}).`) });
    }
  }

  function writeTemporary(file: string, target: string, bytes: Buffer, opened: () => void): void {
    io(file, "prepare", () => {
      const handle = fs.openSync(target, "wx");
      opened(); // Remember ownership even if writing only part of the bytes succeeds.
      try {
        fs.writeFileSync(handle, bytes);
      } finally {
        fs.closeSync(handle);
      }
    });
  }

  let failure: unknown;
  try {
    for (const write of pending) {
      directory(root, path.posix.dirname(write.file), created);
      writeTemporary(write.file, write.temporary, write.bytes, () => { write.prepared = true; });
      if (write.existing) {
        writeTemporary(write.file, write.backup, write.existing, () => { write.backedUp = true; });
      }
    }
    for (const write of pending) {
      io(write.file, "replace", () => fs.renameSync(write.temporary, write.destination));
      write.prepared = false;
      write.replaced = true;
    }
  } catch (error) {
    failure = error;
    for (const write of [...pending].reverse()) {
      if (!write.replaced) continue;
      recover(write.file, "rollback", () => {
        if (write.backedUp) {
          fs.renameSync(write.backup, write.destination);
          write.backedUp = false;
        } else {
          fs.unlinkSync(write.destination);
        }
        write.replaced = false;
      }, `Falló la restauración del destino${write.backedUp ? `. Copia: ${path.basename(write.backup)}` : ""}`);
    }
  } finally {
    for (const write of pending) {
      if (write.prepared) {
        recover(write.file, "cleanup", () => fs.unlinkSync(write.temporary), "Falló la limpieza del temporal");
      }
      if (write.backedUp && !(failure && write.replaced)) {
        recover(write.file, "cleanup", () => fs.unlinkSync(write.backup), "Falló la limpieza de la copia");
      }
    }
    if (failure) {
      for (const dir of created.reverse()) {
        recover(dir, "cleanup", () => fs.rmdirSync(path.join(root, dir)), "Falló la limpieza del directorio nuevo");
      }
    }
  }
  if (cleanup.length) {
    throw new PipelineError(3, [...(failure instanceof PipelineError ? failure.diagnostics : []), ...cleanup]);
  }
  if (failure) throw failure;
  for (const status of statuses) reporter.out(status);
}

export function run(root: string, command: Command, reporter: Reporter): number {
  try {
    const physicalRoot = io(".", "root", () => fs.realpathSync.native(root));
    if (command === "validate") {
      validate(physicalRoot, reporter);
      return 0;
    }
    return withLock(physicalRoot, () => {
      if (command === "check") return check(physicalRoot, reporter);
      const artifacts = command === "transform" ? transform(physicalRoot, false) : generate(physicalRoot);
      publish(physicalRoot, artifacts, reporter);
      return 0;
    });
  } catch (error) {
    if (!(error instanceof PipelineError)) throw error;
    error.diagnostics
      .sort((a, b) => compare(a.pilot, b.pilot) || compare(a.pointer, b.pointer) || compare(a.code, b.code) || compare(a.file, b.file))
      .forEach(({ pilot, file, pointer, code, message }) => {
        reporter.error(`${command} ${pilot} ${file} ${pointer || "/"} [${code}] ${message}`);
      });
    return error.exitCode;
  }
}
