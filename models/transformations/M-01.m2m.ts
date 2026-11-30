import {
  boundaries, guardCodes, milestoneColumns, states, validatePim, validatePsm,
  type Psm,
} from "../metamodels/M-01";
import { compare, validateTrace } from "../metamodels/common";

export function toPsm(input: unknown): Psm {
  const pim = validatePim(input);
  const next: Psm["next"] = { PENDING: [], PACKING: [], SHIPPED: [], DELIVERED: [], CANCELLED: [] };
  for (const [id, from, to] of pim.operations) {
    next[from].push([to, id]);
  }
  for (const state of states) {
    next[state].sort(([a, idA], [b, idB]) => compare(a, b) || compare(idA, idB));
  }

  const psm = validatePsm({
    schema: "psm/1",
    id: pim.id,
    rf: pim.rf,
    statusType: "ShipmentStatus",
    roles: pim.roles.sort(compare),
    initialStatus: [pim.initial.normal, pim.initial.priorCancellation],
    next,
    guards: pim.checks.map((check) => guardCodes[check]),
    effects: Object.fromEntries(pim.operations.map(([id, , , milestone]) => [id, milestoneColumns[milestone]])),
    external: Object.fromEntries(pim.boundaries.map(([id, origins]) => [id, [boundaries[id].adapter, origins.sort(compare)]])),
  });

  validateTrace(
    [...pim.operations.map(([id]) => id), ...pim.boundaries.map(([id]) => id)],
    [...Object.values(psm.next).flatMap((edges) => edges.map(([, id]) => id)), ...Object.keys(psm.effects), ...Object.keys(psm.external)],
  );
  return psm;
}
