import { describe, expect, it } from "vitest";
import { validatePim, validatePsm } from "../../models/metamodels/M-03";
import pim from "../../models/pim/M-03.json";
import psm from "../../models/psm/M-03.json";
import { toPsm } from "../../models/transformations/M-03.m2m";
import { emit, outputPath } from "../../models/transformations/M-03.m2t";
import {
  availableStock, isLowStock, QUANTITY_MIN, QUANTITY_MAX, REORDER_POINT_MIN, REORDER_POINT_MAX,
} from "../../services/inventory-service/src/generated/stock-rules.generated";

describe("M-03 · restricciones y saldo", () => {
  it("valida dos niveles independientes y normaliza estados y trazas", () => {
    expect(validatePim(pim)).toEqual(pim);
    expect(validatePsm(psm)).toEqual(psm);
    expect(toPsm({ ...pim, reservationStates: [...pim.reservationStates].reverse() })).toEqual(psm);
    const code = emit(psm)[outputPath];
    for (const id of Object.keys(pim.rules)) expect(code).toContain(id);
  });

  it.each([
    ["referencia incorrecta", { ...pim, low: ["falseWhenNull", "le", "onHand", "point"] }, /\/low\/3/],
    ["comparador fuera de vocabulario", { ...pim, low: ["falseWhenNull", "gt", "available", "reorderPoint"] }, /\/low\/1/],
    ["rango invertido", { ...pim, quantity: [2, 1] }, /\/quantity \[inverted_range\]/],
    ["cantidad no positiva", { ...pim, quantity: [0, 1] }, /\/quantity\/0/],
    ["cantidad fraccionaria", { ...pim, quantity: [1, 1.2] }, /\/quantity\/1/],
    ["umbral negativo", { ...pim, thresholdInput: [-1, 1] }, /\/thresholdInput\/0/],
    ["revisión no segura", { ...pim, revision: [1, Number.MAX_SAFE_INTEGER + 1] }, /\/revision\/1/],
    ["regla omitida", { ...pim, rules: { ...pim.rules, "INV-07": undefined } }, /\/rules\/INV-07/],
    ["estado duplicado", { ...pim, reservationStates: ["EXPIRED", ...pim.reservationStates.slice(1)] }, /\/reservationStates\/3 \[duplicate\]/],
  ])("rechaza PIM con %s", (_case, source, diagnostic) => {
    expect(() => toPsm(source)).toThrow(diagnostic);
  });

  it.each([
    ["columnas/clave incompatibles", { ...psm, checks: { ...psm.checks, "INV-01": ["branch_id", "variant_id"] } }, /\/checks\/INV-01\/0/],
    ["opcode no admitido", { ...psm, functions: { ...psm.functions, availableStock: ["INV-03", "sumNumber", ["onHand", "reserved"]] } }, /\/functions\/availableStock\/1/],
    ["operando nullable incompatible", { ...psm, functions: { ...psm.functions, availableStock: ["INV-03", "subNumber", ["onHand", "reorderPoint"]] } }, /\/functions\/availableStock\/2\/1/],
    ["límite incoherente", { ...psm, dtoBounds: { ...psm.dtoBounds, reorderPoint: [50, 49] } }, /\/dtoBounds\/reorderPoint \[inverted_range\]/],
    ["control de almacenamiento incoherente", { ...psm, storage: { ...psm.storage, "INV-05": ["beforeUpdateIncrement", 2, 1] } }, /\/storage\/INV-05 \[inverted_range\]/],
  ])("rechaza PSM con %s antes de emitir", (_case, source, diagnostic) => {
    expect(() => emit(source)).toThrow(diagnostic);
  });

  it("mapea ambos opcodes de umbral y traslada límites editables sin truncarlos", () => {
    const mapped = toPsm({ ...pim, quantity: [2, 500], thresholdInput: [1, 100], revision: [1, 900], low: ["falseWhenNull", "lt", "available", "reorderPoint"] });
    expect(mapped.functions.isLowStock).toEqual(["INV-04", "nullableLt", ["available", "reorderPoint"]]);
    expect(mapped.dtoBounds).toEqual({ quantity: [2, 500], reorderPoint: [1, 100] });
    expect(mapped.storage["INV-05"]).toEqual(["beforeUpdateIncrement", 1, 900]);
    expect(emit(mapped)[outputPath]).toContain("export const QUANTITY_MAX = 500;");
  });

  it("expone los límites aprobados y la resta", () => {
    expect([QUANTITY_MIN, QUANTITY_MAX, REORDER_POINT_MIN, REORDER_POINT_MAX]).toEqual([1, 1_000_000, 0, 1_000_000]);
    expect(availableStock(7, 2)).toBe(5);
    expect(availableStock(2, 2)).toBe(0);
  });

  it.each([[null, false], [4, false], [5, true], [6, true]] as const)(
    "evalúa disponible 5 frente al umbral %s", (threshold, expected) => {
      expect(isLowStock(availableStock(7, 2), threshold)).toBe(expected);
      expect(isLowStock(0, 0)).toBe(true);
    },
  );
});
