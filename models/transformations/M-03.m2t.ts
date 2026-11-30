import { validatePsm, type Psm } from "../metamodels/M-03";
import { generatedHeader } from "../metamodels/common";

export const outputPath = "services/inventory-service/src/generated/stock-rules.generated.ts";

const arithmetic = { subNumber: "-" } satisfies Record<Psm["functions"]["availableStock"][1], string>;
const comparison = { nullableLte: "<=", nullableLt: "<" } satisfies Record<Psm["functions"]["isLowStock"][1], string>;

export function emit(input: unknown): Record<typeof outputPath, string> {
  const psm = validatePsm(input);
  const [availableId, subtract, [onHand, reserved]] = psm.functions.availableStock;
  const [lowId, compare, [available, reorderPoint]] = psm.functions.isLowStock;
  const code = [
    ...generatedHeader(psm.id),
    "// INV-01, INV-02: clave y restricciones de saldo en SQL.",
    "// INV-05, INV-06, INV-07: revisión, replay y outbox en persistencia y servicio.",
    "",
    "// INV-02, INV-04: límites de entrada de movimiento, reserva y punto de reorden.",
    `export const QUANTITY_MIN = ${psm.dtoBounds.quantity[0]};`,
    `export const QUANTITY_MAX = ${psm.dtoBounds.quantity[1]};`,
    `export const REORDER_POINT_MIN = ${psm.dtoBounds.reorderPoint[0]};`,
    `export const REORDER_POINT_MAX = ${psm.dtoBounds.reorderPoint[1]};`,
    "",
    `// ${availableId}`,
    `export function availableStock(${onHand}: number, ${reserved}: number): number {`,
    `  return ${onHand} ${arithmetic[subtract]} ${reserved};`,
    "}",
    "",
    `// ${lowId}`,
    `export function isLowStock(${available}: number, ${reorderPoint}: number | null): boolean {`,
    `  return ${reorderPoint} !== null && ${available} ${comparison[compare]} ${reorderPoint};`,
    "}",
    "",
  ].join("\n");
  return { [outputPath]: code };
}
