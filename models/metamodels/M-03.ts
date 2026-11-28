import { z } from "zod";
import { duplicates, issue, parseModel, type Issue } from "./common";

export const stockColumns = {
  variantId: "variant_id",
  branchId: "branch_id",
  onHand: "on_hand",
  reserved: "reserved",
  reorderPoint: "reorder_point",
  revision: "revision",
} as const;
const reservationStates = ["RESERVED", "COMMITTED", "RELEASED", "EXPIRED"] as const;
const reservations = z.array(z.enum(reservationStates)).length(reservationStates.length);
const positive = z.int().min(1);
const natural = z.int().min(0);
const quantity = z.tuple([positive, positive]);
const reorderPoint = z.tuple([natural, natural]);
const identity = { id: z.literal("M-03"), rf: z.literal("RF-10") };

export const pimSchema = z.strictObject({
  ...identity,
  schema: z.literal("pim/1"),
  stockKey: z.tuple([z.literal("variantId"), z.literal("branchId")]),
  balance: z.literal("boundedReserved"),
  available: z.tuple([z.literal("subtract"), z.literal("onHand"), z.literal("reserved")]),
  low: z.tuple([z.literal("falseWhenNull"), z.enum(["le", "lt"]), z.literal("available"), z.literal("reorderPoint")]),
  quantity,
  thresholdInput: reorderPoint,
  revision: z.tuple([positive, positive]),
  reservationStates: reservations,
  rules: z.strictObject({
    "INV-01": z.literal("uniqueStock"),
    "INV-02": z.literal("boundedAmounts"),
    "INV-03": z.literal("netAvailable"),
    "INV-04": z.literal("reorderEachChange"),
    "INV-05": z.literal("monotoneRevision"),
    "INV-06": z.literal("reservationReplay"),
    "INV-07": z.literal("atomicStockEvents"),
  }),
});

export const psmSchema = z.strictObject({
  ...identity,
  schema: z.literal("psm/1"),
  stockType: z.literal("InventoryStock"),
  columns: z.strictObject({
    variantId: z.literal(stockColumns.variantId),
    branchId: z.literal(stockColumns.branchId),
    onHand: z.literal(stockColumns.onHand),
    reserved: z.literal(stockColumns.reserved),
    reorderPoint: z.literal(stockColumns.reorderPoint),
    revision: z.literal(stockColumns.revision),
  }),
  checks: z.strictObject({
    "INV-01": z.tuple([z.literal(stockColumns.variantId), z.literal(stockColumns.branchId)]),
    "INV-02": z.array(z.enum([
      "nonnegativeOnHand", "nonnegativeReserved", "reservedAtMostOnHand", "nonnegativeOrNullPoint",
    ])).length(4),
  }),
  functions: z.strictObject({
    availableStock: z.tuple([z.literal("INV-03"), z.literal("subNumber"), z.tuple([z.literal("onHand"), z.literal("reserved")])]),
    isLowStock: z.tuple([
      z.literal("INV-04"), z.enum(["nullableLte", "nullableLt"]),
      z.tuple([z.literal("available"), z.literal("reorderPoint")]),
    ]),
  }),
  dtoBounds: z.strictObject({ quantity, reorderPoint }),
  storage: z.strictObject({
    "INV-05": z.tuple([z.literal("beforeUpdateIncrement"), positive, positive]),
    "INV-06": z.tuple([z.literal("reservationUniqueKeys"), reservations]),
    "INV-07": z.literal("transactionalOutboxAndCancellationDedup"),
  }),
});

export type Pim = z.infer<typeof pimSchema>;
export type Psm = z.infer<typeof psmSchema>;

function rangeIssues(min: number, max: number, path: string[]): Issue[] {
  return min > max ? [issue(path, "inverted_range", "El mínimo debe ser menor o igual al máximo.")] : [];
}

export function validatePim(input: unknown): Pim {
  return parseModel(pimSchema, input, (model) => [
    ...rangeIssues(...model.quantity, ["quantity"]),
    ...rangeIssues(...model.thresholdInput, ["thresholdInput"]),
    ...rangeIssues(...model.revision, ["revision"]),
    ...duplicates(model.reservationStates, ["reservationStates"]),
  ]);
}

export function validatePsm(input: unknown): Psm {
  return parseModel(psmSchema, input, (model) => {
    const [, minRevision, maxRevision] = model.storage["INV-05"];
    return [
      ...rangeIssues(...model.dtoBounds.quantity, ["dtoBounds", "quantity"]),
      ...rangeIssues(...model.dtoBounds.reorderPoint, ["dtoBounds", "reorderPoint"]),
      ...rangeIssues(minRevision, maxRevision, ["storage", "INV-05"]),
      ...duplicates(model.checks["INV-02"], ["checks", "INV-02"]),
      ...duplicates(model.storage["INV-06"][1], ["storage", "INV-06", 1]),
    ];
  });
}
