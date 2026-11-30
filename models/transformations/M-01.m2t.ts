import { boundaryIds, operationalIds, states, validatePsm, type Psm } from "../metamodels/M-01";
import { compare, generatedHeader } from "../metamodels/common";

export const outputPath = "services/logistics-service/src/generated/pick-pack.generated.ts";

const guardExpression = {
  employeeOtherCourier: 'facts.actorRole === "EMPLOYEE" && facts.courierId && facts.courierId !== facts.actorId',
  differentVersion: "facts.expectedVersion !== facts.actualVersion",
  employeeCannotDeliver: 'facts.to === "DELIVERED" && facts.actorRole === "EMPLOYEE" && facts.courierId !== facts.actorId',
  missingDispatchData: 'facts.to === "SHIPPED" && (!facts.courierId || !facts.deliveryAddress)',
  missingPair: "!allowedOperationalTransition(facts.from, facts.to)",
} satisfies Record<Psm["guards"][number][0], string>;

export function emit(input: unknown): Record<typeof outputPath, string> {
  const psm = validatePsm(input);
  const rows = [...states].sort(compare).map((state) => {
    const edges = [...psm.next[state]].sort(([a, idA], [b, idB]) => compare(a, b) || compare(idA, idB));
    const comment = edges.length ? ` // ${edges.map(([, id]) => id).join(", ")}` : "";
    return `  ${state}: [${edges.map(([to]) => JSON.stringify(to)).join(", ")}],${comment}`;
  });
  const code = [
    ...generatedHeader(psm.id),
    'import type { ShipmentActor, ShipmentStatus } from "../shipments/shipments.types";',
    "",
    "export interface ChangeStatusFacts {",
    "  from: ShipmentStatus;",
    "  to: ShipmentStatus;",
    '  actorRole: ShipmentActor["role"];',
    "  actorId: string;",
    "  courierId: string | null;",
    "  deliveryAddress: string | null;",
    "  expectedVersion: number;",
    "  actualVersion: number;",
    "}",
    "",
    "export type PolicyFailure =",
    ...psm.guards.map(([, reason], index) => `  | ${JSON.stringify(reason)}${index === psm.guards.length - 1 ? ";" : ""}`),
    "",
    "const NEXT: Record<ShipmentStatus, readonly ShipmentStatus[]> = {",
    ...rows,
    "};",
    "",
    ...operationalIds.map((id) => `// ${id}: hito ${psm.effects[id]} aplicado en Logistics.`),
    ...boundaryIds.map((id) => `// ${id}: frontera externa en ${psm.external[id][0]}.`),
    "",
    "export function allowedOperationalTransition(from: ShipmentStatus, to: ShipmentStatus): boolean {",
    "  return NEXT[from].includes(to);",
    "}",
    "",
    "export function evaluateChangeStatus(facts: ChangeStatusFacts): PolicyFailure | null {",
    ...psm.guards.flatMap(([opcode, reason]) => [
      `  if (${guardExpression[opcode]}) {`,
      `    return ${JSON.stringify(reason)};`,
      "  }",
    ]),
    "  return null;",
    "}",
    "",
  ].join("\n");
  return { [outputPath]: code };
}
