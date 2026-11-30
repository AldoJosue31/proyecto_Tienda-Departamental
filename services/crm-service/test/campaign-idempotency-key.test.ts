import { expect, it, vi } from "vitest";
import { CrmService } from "../src/crm/crm.service";
import type { CouponCampaignInput } from "../src/crm/crm.types";

const creator = "ad000000-0000-4000-8000-000000000001";
const campaign: CouponCampaignInput = {
  months: 3,
  couponCode: "F13B-CRM",
  validUntil: "2099-01-01T00:00:00Z",
  discountType: "PERCENTAGE",
  discountValue: 10,
  targetScope: "ALL",
};
const required = { code: "IDEMPOTENCY_KEY_REQUIRED", message: "El encabezado Idempotency-Key es obligatorio" };
const overlong = { code: "VALIDATION_ERROR", message: "Idempotency-Key no puede exceder 200 caracteres" };

it.each([
  { label: "missing", key: undefined, error: required },
  { label: "empty", key: "", error: required },
  { label: "whitespace-only", key: " \t ", error: required },
  { label: "overlong", key: "x".repeat(201), error: overlong },
])("rejects a $label key without opening a transaction", async ({ key, error }) => {
  const withTransaction = vi.fn().mockRejectedValue(new Error("unexpected transaction"));
  const crm = new CrmService({ withTransaction } as never);

  await expect(crm.createCampaign(campaign, creator, key, null)).rejects.toMatchObject({ status: 400, ...error });
  expect(withTransaction).not.toHaveBeenCalled();
});

it.each([
  { label: "one-character", key: "x" },
  { label: "trimmed 200-character", key: ` ${"x".repeat(200)} ` },
])("allows a $label key through the transaction boundary", async ({ key }) => {
  const stop = new Error("stop before database access");
  const withTransaction = vi.fn().mockRejectedValue(stop);
  const crm = new CrmService({ withTransaction } as never);

  await expect(crm.createCampaign(campaign, creator, key, null)).rejects.toBe(stop);
  expect(withTransaction).toHaveBeenCalledTimes(1);
});
