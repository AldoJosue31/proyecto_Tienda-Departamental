import { z } from "zod";

export const pilotIds = ["M-01", "M-03", "M-05"] as const;
export type PilotId = (typeof pilotIds)[number];
export type Level = "pim" | "psm";

export interface Issue {
  pointer: string;
  code: string;
  message: string;
}

export class InvalidModel extends Error {
  constructor(readonly issues: Issue[]) {
    super(issues.map(({ pointer, code, message }) => `${pointer || "/"} [${code}] ${message}`).join("\n"));
  }
}

export function issue(path: readonly PropertyKey[], code: string, message: string): Issue {
  const pointer = path.map((part) => "/" + String(part).replaceAll("~", "~0").replaceAll("/", "~1")).join("");
  return { pointer, code, message };
}

export function compare(left: string, right: string): number {
  return left < right ? -1 : left > right ? 1 : 0;
}

export function parseModel<T>(schema: z.ZodType<T>, input: unknown, semantic: (model: T) => Issue[]): T {
  const parsed = schema.safeParse(input);
  const issues = parsed.success
    ? [...reservedProperties(input), ...semantic(parsed.data)]
    : parsed.error.issues.flatMap((entry) => {
      if (entry.code === "unrecognized_keys") {
        return entry.keys.map((key) => issue([...entry.path, key], "unknown_field", "Propiedad no admitida."));
      }
      // Some Zod diagnostics contain the input. Report only schema information.
      if (entry.path[0] === "schema") {
        return [issue(entry.path, "schema_version", "Nivel o versión de esquema incompatible con la ruta.")];
      }
      if (entry.path[0] === "id" || entry.path[0] === "rf") {
        return [issue(entry.path, "model_identity", "Identificador o requisito incompatible con el piloto.")];
      }
      const message = entry.code === "invalid_value"
        ? `Se esperaba uno de ${entry.values.map((value) => JSON.stringify(value)).join(", ")}.`
        : entry.code === "invalid_type"
          ? `Se esperaba el tipo ${entry.expected} en este campo obligatorio.`
          : entry.code === "custom"
            ? entry.message
            : "El valor no cumple el formato, el rango o la cardinalidad del esquema.";
      return [issue(entry.path, entry.code, message)];
    });
  if (!parsed.success || issues.length) {
    throw new InvalidModel(issues.sort((a, b) => compare(a.pointer, b.pointer) || compare(a.code, b.code)));
  }
  return parsed.data;
}

// Zod omits __proto__ from strict object parsing. It is still an unknown property in JSON.
function reservedProperties(input: unknown, path: PropertyKey[] = []): Issue[] {
  if (!input || typeof input !== "object") return [];
  return Object.entries(input).flatMap(([key, value]) => {
    const field = [...path, key];
    return key === "__proto__"
      ? [issue(field, "unknown_field", "Propiedad no admitida.")]
      : reservedProperties(value, field);
  });
}

export function duplicates<T>(items: readonly T[], path: readonly PropertyKey[]): Issue[] {
  const seen = new Set<T>();
  return items.flatMap((item, index) => {
    if (seen.has(item)) return [issue([...path, index], "duplicate", "Elemento repetido.")];
    seen.add(item);
    return [];
  });
}

export function validateTrace(source: readonly string[], target: readonly string[]): void {
  const expected = [...new Set(source)].sort(compare);
  const actual = [...new Set(target)].sort(compare);
  if (expected.length !== actual.length || expected.some((id, index) => id !== actual[index])) {
    throw new InvalidModel([issue([], "trace", "Los IDs de procedencia del PSM deben cubrir exactamente los IDs del PIM.")]);
  }
}

export function generatedHeader(id: PilotId): string[] {
  return [
    // Canonical header used by the emitters and the CLI's ownership check.
    `// @generated MDD v1 | ${id} | models/psm/${id}.json | npm run mdd:generate`,
    "// Editar el PIM o la transformación y regenerar.",
    "",
  ];
}
