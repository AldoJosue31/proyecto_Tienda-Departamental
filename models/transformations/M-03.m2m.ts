import { stockColumns, validatePim, validatePsm, type Psm } from "../metamodels/M-03";
import { compare, validateTrace } from "../metamodels/common";

export function toPsm(input: unknown): Psm {
  const pim = validatePim(input);
  const [, ...availableOperands] = pim.available;
  const [, comparator, ...lowOperands] = pim.low;
  const psm = validatePsm({
    schema: "psm/1",
    id: pim.id,
    rf: pim.rf,
    stockType: "InventoryStock",
    columns: stockColumns,
    checks: {
      "INV-01": pim.stockKey.map((key) => stockColumns[key]),
      "INV-02": ["nonnegativeOnHand", "nonnegativeReserved", "reservedAtMostOnHand", "nonnegativeOrNullPoint"].sort(compare),
    },
    functions: {
      availableStock: ["INV-03", "subNumber", availableOperands],
      isLowStock: ["INV-04", comparator === "le" ? "nullableLte" : "nullableLt", lowOperands],
    },
    dtoBounds: { quantity: pim.quantity, reorderPoint: pim.thresholdInput },
    storage: {
      "INV-05": ["beforeUpdateIncrement", ...pim.revision],
      "INV-06": ["reservationUniqueKeys", pim.reservationStates.sort(compare)],
      "INV-07": "transactionalOutboxAndCancellationDedup",
    },
  });

  validateTrace(Object.keys(pim.rules), [
    ...Object.keys(psm.checks), ...Object.values(psm.functions).map(([id]) => id), ...Object.keys(psm.storage),
  ]);
  return psm;
}
