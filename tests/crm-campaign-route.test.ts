import { beforeEach, expect, it, vi } from "vitest";
import { POST } from "@/app/api/crm/campaigns/route";
import { getCurrentUser } from "@/lib/auth/session.server";
import { createCampaign, CrmRequestError } from "@/lib/crm/crm.server";
import type { SessionUser } from "@/lib/auth/roles";
import type { CreateCampaignInput } from "@/lib/crm/crm-types";

vi.mock("@/lib/auth/session.server", () => ({ getCurrentUser: vi.fn() }));
vi.mock("@/lib/crm/crm.server", () => ({
  createCampaign: vi.fn(),
  CrmRequestError: class extends Error {
    constructor(message: string, readonly status: number) { super(message); }
  },
}));

const session: SessionUser = { id: "synthetic-admin", email: "synthetic@example.test", name: "Synthetic admin", role: "ADMIN" };
const input: CreateCampaignInput = {
  months: 3, couponCode: "F13B-CRM", validUntil: "2099-01-01T00:00:00Z",
  discountType: "PERCENTAGE", discountValue: 10, targetScope: "ALL",
};

function request(key?: string) {
  const headers = new Headers({ "Content-Type": "application/json", "X-Correlation-Id": "f13b-contract" });
  if (key !== undefined) headers.set("Idempotency-Key", key);
  return new Request("http://localhost/api/crm/campaigns", { method: "POST", headers, body: JSON.stringify(input) });
}

beforeEach(() => {
  vi.resetAllMocks();
  vi.mocked(getCurrentUser).mockResolvedValue(session);
});

it.each([
  { label: "missing", key: undefined },
  { label: "empty", key: "" },
  { label: "whitespace-only", key: " \t " },
])("rejects a $label key before forwarding a campaign", async ({ key }) => {
  const response = await POST(request(key));

  expect(response.status).toBe(400);
  expect(response.headers.get("X-Correlation-Id")).toBe("f13b-contract");
  await expect(response.json()).resolves.toEqual({
    code: "IDEMPOTENCY_KEY_REQUIRED", message: "El encabezado Idempotency-Key es obligatorio", correlationId: "f13b-contract",
  });
  expect(createCampaign).not.toHaveBeenCalled();
});

it.each([
  { user: null, status: 401, code: "UNAUTHENTICATED" },
  { user: { ...session, role: "EMPLOYEE" } satisfies SessionUser, status: 403, code: "FORBIDDEN" },
  { user: { ...session, role: "CUSTOMER" } satisfies SessionUser, status: 403, code: "FORBIDDEN" },
])("preserves $status authorization before validating the key", async ({ user, status, code }) => {
  vi.mocked(getCurrentUser).mockResolvedValue(user);

  const response = await POST(request());

  expect(response.status).toBe(status);
  await expect(response.json()).resolves.toMatchObject({ code });
  expect(createCampaign).not.toHaveBeenCalled();
});

it("keeps the explicit key and the campaign response on an identical retry", async () => {
  const result = { campaign: {
    id: "synthetic-campaign", createdBy: session.id, segmentMonths: input.months,
    couponCode: input.couponCode, validUntil: input.validUntil, status: "QUEUED" as const,
    createdAt: "2026-11-29T00:00:00Z", updatedAt: "2026-11-29T00:00:00Z", targetCount: 1,
    pendingCount: 1, sentCount: 0, simulatedCount: 0, unknownCount: 0, failedCount: 0, undeliverableCount: 0,
  } };
  vi.mocked(createCampaign).mockResolvedValue(result);

  for (let attempt = 0; attempt < 2; attempt++) {
    const response = await POST(request(" campaign-key "));

    expect(response.status).toBe(202);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    await expect(response.json()).resolves.toEqual(result);
  }
  expect(vi.mocked(createCampaign).mock.calls).toEqual([[input, "campaign-key"], [input, "campaign-key"]]);
});

it("keeps the existing BFF error mapping for an overlong key rejected by CRM", async () => {
  const message = "No fue posible completar la operación de CRM.";
  const key = "x".repeat(201);
  vi.mocked(createCampaign).mockRejectedValue(new CrmRequestError(message, 400, "upstream"));

  const response = await POST(request(key));

  expect(response.status).toBe(400);
  await expect(response.json()).resolves.toMatchObject({ code: "CAMPAIGN_UNAVAILABLE", message });
  expect(createCampaign).toHaveBeenCalledWith(input, key);
});
