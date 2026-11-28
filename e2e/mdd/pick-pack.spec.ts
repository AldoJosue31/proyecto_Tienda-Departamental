import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { expect, test, type Page } from "@playwright/test";

const project = "mdd-f05-pick-pack";
const web = "http://localhost:33005";
const gateway = "http://127.0.0.1:38005";
const database = `${project}-logistics-postgres-1`;
const reportDir = process.env.MDD_F05_REPORT_DIR!;
const fixtureDir = process.env.MDD_F05_FIXTURE_DIR;
if (!fixtureDir) throw new Error("Define MDD_F05_FIXTURE_DIR con la copia V0 aislada.");

type Fixture = {
  releaseId: string;
  product: { name: string };
  variants: { sku: string }[];
  branches: { name: string }[];
  customerEmail: string;
  employeeId: string;
};
type Role = "ADMIN" | "EMPLOYEE" | "CUSTOMER";
type Status = "PENDING" | "PACKING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
type Shipment = { id: string; orderId: string; status: Status; version: number; courierId: string | null };
type Snapshot = {
  status: Status;
  version: number;
  assigned: boolean;
  address: boolean;
  milestones: boolean[];
  history: { from: Status | null; to: Status; role: Role | null; source: string; correlated: boolean }[];
  events: { type: string; state: Status; version: number; published: boolean; correlated: boolean }[];
};

const fixture = JSON.parse(readFileSync(path.join(fixtureDir, ".env.principal-fixture"), "utf8")) as Fixture;
const credentials = Object.fromEntries(readFileSync(path.join(fixtureDir, ".env.mdd-f05"), "utf8").trim().split(/\r?\n/).map(line => {
  const index = line.indexOf("=");
  return [line.slice(0, index), line.slice(index + 1)];
}));
const email = (role: Role) => role === "CUSTOMER" ? fixture.customerEmail : role.toLowerCase() + "@departamental.local";
const password = (role: Role) => credentials["SEED_" + role + "_PASSWORD"];
const address = "Destino ficticio universitario, Centro CDMX";

test.beforeAll(() => {
  expect(fixture.releaseId).toBe(project);
  for (const [service, hostPort] of [["aplicacion-web", "33005"], ["pasarela-api", "38005"], ["logistics-postgres", null]] as const) {
    const result = JSON.parse(execFileSync("docker", ["inspect", `${project}-${service}-1`], { encoding: "utf8" }))[0];
    expect(result.Config.Labels["com.docker.compose.project"]).toBe(project);
    expect(result.State.Running).toBe(true);
    expect(Object.values(result.NetworkSettings.Ports).flatMap(ports => ports ?? [])).toEqual(
      hostPort ? [{ HostIp: "127.0.0.1", HostPort: hostPort }] : [],
    );
  }
});

function report(name: string, result: object): void {
  writeFileSync(path.join(reportDir, `${name}.json`), JSON.stringify(result, null, 2) + "\n");
}

async function signIn(page: Page, role: Role, next: string): Promise<void> {
  await page.context().clearCookies();
  await page.goto(`/login?next=${encodeURIComponent(next)}`);
  await page.getByLabel("Correo institucional o de cliente").fill(email(role));
  await page.getByLabel("Contraseña", { exact: true }).fill(password(role));
  await page.getByRole("button", { name: "Entrar de forma segura" }).click();
  await expect(page).toHaveURL(web + next);
}

async function buy(page: Page): Promise<string> {
  await page.goto("/?q=" + encodeURIComponent(fixture.product.name));
  await page.getByRole("button", { name: "Elegir y agregar" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("radio", { name: new RegExp(fixture.variants[0].sku) }).press("Space");
  await dialog.getByRole("button", { name: "Agregar a la bolsa", exact: true }).click();
  await dialog.getByRole("link", { name: /Ver bolsa/ }).click();
  await page.getByRole("radio", { name: new RegExp(fixture.branches[0].name) }).press("Space");
  const response = page.waitForResponse(res => res.url().endsWith("/api/checkout") && res.request().method() === "POST");
  await page.getByRole("button", { name: "Confirmar pedido", exact: true }).click();
  const result = await response;
  expect(result.status()).toBe(201);
  const { order } = await result.json();
  return order.id;
}

async function bearer(role: Role): Promise<string> {
  const response = await fetch(gateway + "/auth/login", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: email(role), password: password(role) }),
  });
  expect(response.status).toBe(200);
  const { accessToken } = await response.json();
  if (typeof accessToken !== "string") throw new Error("Auth no entregó el bearer sintético.");
  return accessToken;
}

async function api(token: string, endpoint: string, data?: object, correlation?: string) {
  const response = await fetch(gateway + endpoint, {
    method: data ? "PATCH" : "GET",
    headers: {
      Authorization: "Bearer " + token, "Content-Type": "application/json",
      ...(correlation ? { "X-Correlation-Id": correlation } : {}),
    },
    body: data ? JSON.stringify(data) : undefined,
  });
  return { status: response.status, body: await response.json(), correlation: response.headers.get("X-Correlation-Id") };
}

async function projected(token: string, orderId: string): Promise<Shipment> {
  let found: Shipment | undefined;
  await expect.poll(async () => {
    const result = await api(token, "/shipments");
    found = result.body.shipments?.find((item: Shipment) => item.orderId === orderId);
    return found?.status;
  }).toBe("PENDING");
  return found!;
}

function snapshot(id: string): Snapshot {
  if (!/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id)) throw new Error("ID sintético inválido");
  const sql = `SELECT json_build_object(
    'status', s.status, 'version', s.version, 'assigned', s.courier_id IS NOT NULL, 'address', s.delivery_address IS NOT NULL,
    'milestones', json_build_array(s.packed_at IS NOT NULL,s.shipped_at IS NOT NULL,s.delivered_at IS NOT NULL,s.cancelled_at IS NOT NULL),
    'history', (SELECT json_agg(json_build_object('from', t.from_status,'to',t.to_status,'role',t.actor_role,
       'source',t.source,'correlated',t.correlation_id IS NOT NULL) ORDER BY t.created_at,t.id)
       FROM logistics_shipment_transitions t WHERE t.shipment_id=s.id),
    'events', (SELECT json_agg(json_build_object('type',o.event_type,'state',o.payload->>'status',
       'version',(o.payload->>'version')::int,'published',o.published_at IS NOT NULL,'correlated',o.correlation_id IS NOT NULL)
       ORDER BY (o.payload->>'version')::int)
       FROM logistics_outbox_events o WHERE o.payload->>'shipmentId'=s.id::text)
    ) FROM logistics_shipments s WHERE s.id='${id}';`;
  return JSON.parse(execFileSync("docker", ["exec", database, "psql", "-XAt", "-v", "ON_ERROR_STOP=1",
    "-U", "logistics_service", "-d", "logistics_service", "-c", sql], { encoding: "utf8" }));
}

async function confirmed(id: string, count: number): Promise<Snapshot> {
  let persisted: Snapshot;
  await expect.poll(() => {
    persisted = snapshot(id);
    return persisted.events.filter(event => event.published).length;
  }).toBe(count);
  return persisted!;
}

function patch(token: string, shipment: Shipment, status: Status, version: number, correlation = "mdd-f05-http") {
  return api(token, `/shipments/${shipment.id}/status`, { status, version }, correlation);
}

function failure(result: Awaited<ReturnType<typeof api>>, status: number, code: string) {
  expect(result.status).toBe(status);
  expect(result.body.code).toBe(code);
  expect(result.body.correlationId).toBe(result.correlation);
  return { status, code, message: result.body.message };
}

test("preparación y despacho en navegador, entrega asignada y efectos confirmados", async ({ page }) => {
  await signIn(page, "CUSTOMER", "/");
  const orderId = await buy(page);
  const admin = await bearer("ADMIN");
  const employee = await bearer("EMPLOYEE");
  const customer = await bearer("CUSTOMER");
  const shipment = await projected(admin, orderId);
  expect(shipment).toMatchObject({ version: 1, courierId: null });

  await test.step("El guard rechaza CUSTOMER antes de actualizar el envío", async () => {
    failure(await patch(customer, shipment, "PACKING", 1), 403, "FORBIDDEN");
  });
  await signIn(page, "ADMIN", "/operations");
  await page.getByRole("button").filter({ hasText: orderId.slice(0, 8).toUpperCase() }).click();
  const detail = page.getByRole("complementary", { name: /Detalle del envío/ });
  const waitsFor = (operation: string) => page.waitForResponse(response =>
    response.url().endsWith(`/api/operations/shipments/${shipment.id}/${operation}`) && response.request().method() === "PATCH",
  );

  const tracking = await test.step("Esperar asignación exitosa y versión actualizada antes de empaque", async () => {
    await page.getByRole("combobox", { name: /Repartidor habilitado/ }).selectOption(fixture.employeeId);
    await page.getByLabel("Dirección de entrega").fill(address);
    const response = waitsFor("tracking");
    await page.getByRole("button", { name: /Guardar asignación/ }).click();
    const received = await response;
    expect(received.status()).toBe(200);
    expect(received.request().postDataJSON().version).toBe(1);
    const { shipment: assigned } = await received.json();
    expect(assigned).toMatchObject({ status: "PENDING", version: 2, courierId: fixture.employeeId });
    await expect(page.getByText("Seguimiento configurado", { exact: true })).toBeVisible();
    return assigned.version as number;
  });

  const stale = failure(await patch(admin, shipment, "PACKING", 1), 409, "SHIPMENT_VERSION_CONFLICT");
  expect(stale.message).toBe("El envío fue actualizado por otra sesión. Actualiza el tablero e inténtalo de nuevo.");
  expect(await confirmed(shipment.id, 1)).toMatchObject({ status: "PENDING", version: 2 });

  const advance = async (label: string, desired: Status, version: number) => {
    const response = waitsFor("status");
    await detail.getByRole("button", { name: label, exact: true }).click();
    const received = await response;
    expect(received.request().postDataJSON()).toEqual({ status: desired, version });
    expect(received.status()).toBe(200);
    expect((await received.json()).shipment).toMatchObject({ status: desired, version: version + 1 });
  };

  await test.step("Empaque y despacho reales por BFF, Gateway y Logistics", async () => {
    await advance("Iniciar empaque", "PACKING", tracking);
    await advance("Marcar como enviado", "SHIPPED", tracking + 1);
  });
  const delivery = await patch(employee, shipment, "DELIVERED", 4, "mdd-f05-delivery");
  expect(delivery.status).toBe(200);
  expect(delivery.correlation).toBe("mdd-f05-delivery");
  expect(delivery.body.shipment).toMatchObject({ status: "DELIVERED", version: 5 });
  expect(delivery.body.shipment.deliveredAt).toEqual(expect.any(String));
  const terminal = failure(await patch(admin, shipment, "PACKING", 5), 409, "INVALID_SHIPMENT_TRANSITION");

  const persisted = await confirmed(shipment.id, 4);
  expect(persisted).toMatchObject({ status: "DELIVERED", version: 5, assigned: true, address: true, milestones: [true, true, true, false] });
  expect(persisted.history.map(entry => [entry.from, entry.to, entry.role, entry.source])).toEqual([
    [null, "PENDING", null, "ORDER_EVENT"], ["PENDING", "PENDING", "ADMIN", "OPERATIONS"],
    ["PENDING", "PACKING", "ADMIN", "OPERATIONS"], ["PACKING", "SHIPPED", "ADMIN", "OPERATIONS"],
    ["SHIPPED", "DELIVERED", "EMPLOYEE", "OPERATIONS"],
  ]);
  expect(persisted.events.map(event => [event.type, event.state, event.version, event.correlated])).toEqual([
    ["shipment.status.changed.v1", "PENDING", 1, true], ["shipment.status.changed.v1", "PACKING", 3, true],
    ["shipment.status.changed.v1", "SHIPPED", 4, true], ["shipment.status.changed.v1", "DELIVERED", 5, true],
  ]);
  report("journey", { actorUI: "ADMIN", courier: "EMPLOYEE", tracking, packed: 3, shipped: 4, stale, terminal, persisted });
});

test("guardias, concurrencia y cancelación sin efectos duplicados", async ({ page }) => {
  await signIn(page, "CUSTOMER", "/");
  const order = await buy(page);
  const admin = await bearer("ADMIN");
  const employee = await bearer("EMPLOYEE");
  const shipment = await projected(admin, order);
  const shipping = failure(await patch(admin, shipment, "SHIPPED", 1), 422, "TRACKING_REQUIRED");
  const unassigned = failure(await patch(employee, shipment, "DELIVERED", 1), 403, "SHIPMENT_NOT_ASSIGNED");
  const contenders = await Promise.all([
    patch(admin, shipment, "PACKING", 1, "mdd-f05-contender-a"),
    patch(admin, shipment, "PACKING", 1, "mdd-f05-contender-b"),
  ]);
  expect(contenders.map(result => result.status).sort()).toEqual([200, 409]);
  const stale = failure(contenders.find(result => result.status === 409)!, 409, "SHIPMENT_VERSION_CONFLICT");
  const packed = await confirmed(shipment.id, 2);
  expect(packed).toMatchObject({ status: "PACKING", version: 2, assigned: false, milestones: [true, false, false, false] });
  expect(packed.history).toHaveLength(2);
  expect(packed.events).toHaveLength(2);

  const cancelled = await page.request.post(`/api/orders/${order}/cancel`, { data: { reason: "Caso temporal M-01" }, headers: { Origin: web } });
  expect(cancelled.status()).toBe(201);
  const persisted = await confirmed(shipment.id, 3);
  expect(persisted).toMatchObject({ status: "CANCELLED", version: 3, milestones: [true, false, false, true] });
  expect(persisted.history.map(t => [t.to, t.source])).toEqual([["PENDING", "ORDER_EVENT"], ["PACKING", "OPERATIONS"], ["CANCELLED", "SYSTEM"]]);
  const terminal = failure(await patch(admin, shipment, "PACKING", 3), 409, "INVALID_SHIPMENT_TRANSITION");
  expect(snapshot(shipment.id)).toEqual(persisted);
  report("guards", { shipping, unassigned, stale, terminal, cancellationHttp: cancelled.status(), packed, persisted });
});

test("demostración HTTP de PP-T02 con el modelo elegido", async ({ page }) => {
  const mode = process.env.MDD_F05_MUTATION;
  test.skip(mode !== "canonical" && mode !== "mutated", "Ensayo separado de mutación M-01.");
  await signIn(page, "CUSTOMER", "/");
  const order = await buy(page);
  const admin = await bearer("ADMIN");
  const shipment = await projected(admin, order);
  const tracking = await api(admin, `/shipments/${shipment.id}/tracking`, {
    courierId: fixture.employeeId, courierName: "Fixture sintético", deliveryAddress: address, version: 1,
  });
  expect(tracking.status).toBe(200);
  expect((await patch(admin, shipment, "PACKING", 2)).status).toBe(200);
  const result = await patch(admin, shipment, "SHIPPED", 3);
  const mutation = mode === "mutated";
  expect(result.status).toBe(mutation ? 409 : 200);
  if (mutation) failure(result, 409, "INVALID_SHIPMENT_TRANSITION");
  const persisted = await confirmed(shipment.id, mutation ? 2 : 3);
  expect(persisted).toMatchObject({ status: mutation ? "PACKING" : "SHIPPED", version: mutation ? 3 : 4 });
  report("mutation", { mode, http: result.status, code: result.body.code ?? null, persisted });
});
