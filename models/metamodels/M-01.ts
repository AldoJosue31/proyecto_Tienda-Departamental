import { z } from "zod";
import { duplicates, issue, parseModel, type Issue } from "./common";

export const states = ["PENDING", "PACKING", "SHIPPED", "DELIVERED", "CANCELLED"] as const;
const terminal = ["CANCELLED", "DELIVERED"] as const;
const roles = ["ADMIN", "EMPLOYEE"] as const;
export const guardNames = ["ownership", "version", "deliveryActor", "dispatchData", "edge"] as const;
export const guardCodes = {
  ownership: ["employeeOtherCourier", "otherCourier"],
  version: ["differentVersion", "staleVersion"],
  deliveryActor: ["employeeCannotDeliver", "deliveryDenied"],
  dispatchData: ["missingDispatchData", "trackingRequired"],
  edge: ["missingPair", "illegalEdge"],
} as const;
export const operationalIds = ["PP-T01", "PP-T02", "PP-T03"] as const;
const operationDestinations = {
  "PP-T01": ["PACKING", "packed"],
  "PP-T02": ["SHIPPED", "shipped"],
  "PP-T03": ["DELIVERED", "delivered"],
} as const;
export const milestoneColumns = { packed: "packed_at", shipped: "shipped_at", delivered: "delivered_at" } as const;
export const boundaries = {
  "PP-T04": { result: "cancel", adapter: "cancel", origins: ["PENDING", "PACKING"] },
  "PP-T05": { result: "assign", adapter: "assignTracking", origins: ["PENDING", "PACKING", "SHIPPED"] },
  "PP-T06": { result: "locate", adapter: "recordCourierLocation", origins: ["SHIPPED"] },
} as const;
export const boundaryIds = ["PP-T04", "PP-T05", "PP-T06"] as const;

const status = z.enum(states);
const operatorRoles = z.array(z.enum(roles)).length(roles.length);
const operationId = z.enum(operationalIds);
const boundaryId = z.enum(boundaryIds);
const guard = z.enum(guardNames);
const edge = z.tuple([status, operationId]);
const edges = z.array(edge).max(operationalIds.length);
const identity = { id: z.literal("M-01"), rf: z.literal("RF-14") };

export const pimSchema = z.strictObject({
  ...identity,
  schema: z.literal("pim/1"),
  states: z.array(status).length(states.length),
  terminal: z.array(z.enum(terminal)).length(terminal.length),
  initial: z.strictObject({ normal: z.literal("PENDING"), priorCancellation: z.literal("CANCELLED") }),
  roles: operatorRoles,
  checks: z.array(guard).length(guardNames.length),
  operations: z.array(z.tuple([operationId, status, status, z.enum(["packed", "shipped", "delivered"])])).length(3),
  boundaries: z.array(z.tuple([boundaryId, z.array(status).min(1).max(3), z.enum(["cancel", "assign", "locate"])])).length(3),
});

export const psmSchema = z.strictObject({
  ...identity,
  schema: z.literal("psm/1"),
  statusType: z.literal("ShipmentStatus"),
  roles: operatorRoles,
  initialStatus: z.tuple([z.literal("PENDING"), z.literal("CANCELLED")]),
  next: z.strictObject({ PENDING: edges, PACKING: edges, SHIPPED: edges, DELIVERED: edges, CANCELLED: edges }),
  guards: z.array(z.tuple([
    z.enum(["employeeOtherCourier", "differentVersion", "employeeCannotDeliver", "missingDispatchData", "missingPair"]),
    z.enum(["otherCourier", "staleVersion", "deliveryDenied", "trackingRequired", "illegalEdge"]),
  ])).length(guardNames.length),
  effects: z.strictObject({
    "PP-T01": z.literal("packed_at"),
    "PP-T02": z.literal("shipped_at"),
    "PP-T03": z.literal("delivered_at"),
  }),
  external: z.strictObject({
    "PP-T04": z.tuple([z.literal("cancel"), z.array(z.enum(boundaries["PP-T04"].origins)).length(2)]),
    "PP-T05": z.tuple([z.literal("assignTracking"), z.array(z.enum(boundaries["PP-T05"].origins)).length(3)]),
    "PP-T06": z.tuple([z.literal("recordCourierLocation"), z.array(z.enum(boundaries["PP-T06"].origins)).length(1)]),
  }),
});

export type Pim = z.infer<typeof pimSchema>;
export type Psm = z.infer<typeof psmSchema>;
type Status = z.infer<typeof status>;

function edgeIssues(from: Status, to: Status, expectedTo: Status, fromPath: (number | string)[], toPath: (number | string)[]): Issue[] {
  const issues: Issue[] = [];
  if (from === "CANCELLED" || from === "DELIVERED") {
    issues.push(issue(fromPath, "terminal_origin", "Un estado terminal no admite transiciones operativas."));
  }
  if (from === to) issues.push(issue(toPath, "self_edge", "El destino debe ser distinto del origen."));
  if (to !== expectedTo) issues.push(issue(toPath, "edge_destination", `El ID operativo requiere el destino ${expectedTo}.`));
  return issues;
}

export function validatePim(input: unknown): Pim {
  return parseModel(pimSchema, input, (model) => {
    const issues = [
      ...duplicates(model.states, ["states"]),
      ...duplicates(model.terminal, ["terminal"]),
      ...duplicates(model.roles, ["roles"]),
      ...duplicates(model.checks, ["checks"]),
    ];
    model.checks.forEach((check, index) => {
      if (check !== guardNames[index]) {
        issues.push(issue(["checks", index], "guard_order", `Se esperaba la guardia ${guardNames[index]}.`));
      }
    });
    const ids = new Set<string>();
    const pairs = new Set<string>();
    model.operations.forEach(([id, from, to, milestone], index) => {
      const path = ["operations", index];
      if (ids.has(id)) issues.push(issue([...path, 0], "duplicate_id", "ID operativo repetido."));
      ids.add(id);
      const pair = `${from}:${to}`;
      if (pairs.has(pair)) issues.push(issue([...path, 2], "duplicate_edge", "Par origen/destino repetido."));
      pairs.add(pair);
      const [expectedTo, expectedMilestone] = operationDestinations[id];
      issues.push(...edgeIssues(from, to, expectedTo, [...path, 1], [...path, 2]));
      if (milestone !== expectedMilestone) {
        issues.push(issue([...path, 3], "milestone", `El ID operativo requiere el hito ${expectedMilestone}.`));
      }
    });
    model.boundaries.forEach(([id, origins, result], index) => {
      const path = ["boundaries", index];
      if (ids.has(id)) issues.push(issue([...path, 0], "duplicate_id", "ID de frontera repetido."));
      ids.add(id);
      const boundary = boundaries[id];
      const expected: readonly Status[] = boundary.origins;
      issues.push(...duplicates(origins, [...path, 1]));
      if (origins.length !== expected.length || origins.some((origin) => !expected.includes(origin))) {
        issues.push(issue([...path, 1], "boundary_origins", `Se esperaban los orígenes ${expected.join(", ")}.`));
      }
      if (result !== boundary.result) {
        issues.push(issue([...path, 2], "boundary_result", `Se esperaba el resultado ${boundary.result}.`));
      }
    });
    return issues;
  });
}

export function validatePsm(input: unknown): Psm {
  return parseModel(psmSchema, input, (model) => {
    const issues = duplicates(model.roles, ["roles"]);
    const ids = new Set<string>();
    for (const from of states) {
      const destinations = new Set<Status>();
      model.next[from].forEach(([to, id], index) => {
        const path = ["next", from, index];
        if (destinations.has(to)) issues.push(issue([...path, 0], "duplicate_edge", "Par origen/destino repetido."));
        destinations.add(to);
        if (ids.has(id)) issues.push(issue([...path, 1], "duplicate_id", "ID operativo repetido."));
        ids.add(id);
        const [expectedTo] = operationDestinations[id];
        issues.push(...edgeIssues(from, to, expectedTo, path, [...path, 0]));
      });
    }
    for (const id of operationalIds) {
      if (!ids.has(id)) issues.push(issue(["next"], "missing_id", `Falta la arista ${id}.`));
    }
    model.guards.forEach(([opcode, reason], index) => {
      const [expectedOpcode, expectedReason] = guardCodes[guardNames[index]];
      if (opcode !== expectedOpcode) {
        issues.push(issue(["guards", index, 0], "guard_order", `Se esperaba la instrucción ${expectedOpcode}.`));
      }
      if (reason !== expectedReason) {
        issues.push(issue(["guards", index, 1], "guard_reason", `Se esperaba el motivo ${expectedReason}.`));
      }
    });
    for (const id of boundaryIds) {
      issues.push(...duplicates<string>(model.external[id][1], ["external", id, 1]));
    }
    return issues;
  });
}
