import { describe, expect, it } from "vitest";
import { states, validatePim, validatePsm } from "../../models/metamodels/M-01";
import pim from "../../models/pim/M-01.json";
import psm from "../../models/psm/M-01.json";
import { toPsm } from "../../models/transformations/M-01.m2m";
import { emit, outputPath } from "../../models/transformations/M-01.m2t";
import {
  allowedOperationalTransition, evaluateChangeStatus, type ChangeStatusFacts,
} from "../../services/logistics-service/src/generated/pick-pack.generated";

describe("M-01 · metamodelo Pick & Pack", () => {
  it("valida PIM y PSM de forma independiente", () => {
    expect(validatePim(pim)).toEqual(pim);
    expect(validatePsm(psm)).toEqual(psm);
  });

  it.each([
    ["versión", { ...pim, schema: "pim/2" }, /\/schema \[schema_version\]/],
    ["requisito", { ...pim, rf: "RF-10" }, /\/rf \[model_identity\]/],
    ["campo obligatorio", { ...pim, terminal: undefined }, /\/terminal/],
    ["campo anidado extra", { ...pim, initial: { ...pim.initial, extra: true } }, /\/initial\/extra \[unknown_field\]/],
    ["propiedad reservada extra", { ...pim, initial: JSON.parse('{"normal":"PENDING","priorCancellation":"CANCELLED","__proto__":null}') }, /\/initial\/__proto__ \[unknown_field\]/],
    ["estado duplicado", { ...pim, states: [...pim.states.slice(0, -1), "DELIVERED"] }, /\/states\/4 \[duplicate\]/],
    ["origen inexistente", { ...pim, operations: [["PP-T01", "UNKNOWN", "PACKING", "packed"], ...pim.operations.slice(1)] }, /\/operations\/0\/1/],
    ["origen terminal", { ...pim, operations: [pim.operations[0], ["PP-T02", "DELIVERED", "SHIPPED", "shipped"], pim.operations[2]] }, /\/operations\/1\/1 \[terminal_origin\]/],
    ["ID duplicado", { ...pim, operations: [pim.operations[0], pim.operations[0], pim.operations[2]] }, /\/operations\/1\/0 \[duplicate_id\]/],
    ["par duplicado", { ...pim, operations: [pim.operations[0], ["PP-T02", "PENDING", "PACKING", "shipped"], pim.operations[2]] }, /\/operations\/1\/2 \[duplicate_edge\]/],
    ["precedencia", { ...pim, checks: ["version", "ownership", ...pim.checks.slice(2)] }, /\/checks\/0 \[guard_order\]/],
    ["frontera incorrecta", { ...pim, boundaries: [["PP-T04", ["PENDING", "SHIPPED"], "cancel"], ...pim.boundaries.slice(1)] }, /\/boundaries\/0\/1 \[boundary_origins\]/],
    ["hito incompatible", { ...pim, operations: [["PP-T01", "PENDING", "PACKING", "shipped"], ...pim.operations.slice(1)] }, /\/operations\/0\/3 \[milestone\]/],
  ])("rechaza PIM con %s", (_case, source, diagnostic) => {
    expect(() => toPsm(source)).toThrow(diagnostic);
  });

  it.each([
    ["fila omitida", { ...psm, next: { ...psm.next, CANCELLED: undefined } }, /\/next\/CANCELLED/],
    ["arista omitida", { ...psm, next: { ...psm.next, PACKING: [] } }, /\/next \[missing_id\].*PP-T02/],
    ["ID de frontera en arista", { ...psm, next: { ...psm.next, PENDING: [["PACKING", "PP-T04"]] } }, /\/next\/PENDING\/0\/1/],
    ["salida de estado terminal", { ...psm, next: { ...psm.next, DELIVERED: [["PACKING", "PP-T01"]] } }, /\/next\/DELIVERED\/0 \[terminal_origin\]/],
    ["motivo incompatible", { ...psm, guards: [["employeeOtherCourier", "deliveryDenied"], ...psm.guards.slice(1)] }, /\/guards\/0\/1 \[guard_reason\]/],
    ["hito incorrecto", { ...psm, effects: { ...psm.effects, "PP-T01": "shipped_at" } }, /\/effects\/PP-T01/],
  ])("rechaza PSM con %s antes de emitir", (_case, source, diagnostic) => {
    expect(() => emit(source)).toThrow(diagnostic);
  });

  it("conserva las trazas al normalizar los conjuntos permitidos", () => {
    const reordered = {
      ...pim,
      operations: [...pim.operations].reverse(),
      terminal: [...pim.terminal].reverse(),
      states: [...pim.states].reverse(),
      roles: [...pim.roles].reverse(),
      boundaries: [...pim.boundaries].reverse(),
    };
    expect(toPsm(reordered)).toEqual(psm);
    const code = emit(psm)[outputPath];
    for (const [id] of [...pim.operations, ...pim.boundaries]) expect(code).toContain(id);
  });
});

describe("M-01 · política generada", () => {
  const facts: ChangeStatusFacts = {
    from: "PACKING", to: "SHIPPED", actorRole: "ADMIN", actorId: "admin",
    courierId: "courier", deliveryAddress: "ubicación sintética", expectedVersion: 3, actualVersion: 3,
  };

  it("representa los 25 pares de estados y solo admite las tres aristas operativas", () => {
    const allowed = ["PENDING/PACKING", "PACKING/SHIPPED", "SHIPPED/DELIVERED"];
    for (const from of states) {
      for (const to of states) {
        expect(allowedOperationalTransition(from, to)).toBe(allowed.includes(`${from}/${to}`));
      }
    }
  });

  it.each([
    ["otherCourier", { actorRole: "EMPLOYEE", expectedVersion: 2, to: "DELIVERED" }],
    ["staleVersion", { to: "DELIVERED", actorRole: "EMPLOYEE", courierId: null, expectedVersion: 2 }],
    ["deliveryDenied", { to: "DELIVERED", actorRole: "EMPLOYEE", courierId: null }],
    ["trackingRequired", { from: "PENDING", deliveryAddress: "" }],
    ["trackingRequired", { actorRole: "EMPLOYEE", courierId: "" }],
    ["illegalEdge", { from: "PENDING" }],
    [null, {}],
    [null, { from: "SHIPPED", to: "DELIVERED", courierId: null }],
    [null, { from: "SHIPPED", to: "DELIVERED", actorRole: "EMPLOYEE", courierId: "admin" }],
  ] satisfies [string | null, Partial<ChangeStatusFacts>][])(
    "aplica la precedencia V0 con resultado %s",
    (expected, overrides) => expect(evaluateChangeStatus({ ...facts, ...overrides })).toBe(expected),
  );
});
