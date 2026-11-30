import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { env, assertIsolation, signIn, auth, orders } from "../accounts/helpers";
import { pool } from "../../scripts/release-test-support.mjs";

const fixture = JSON.parse(readFileSync(".env.phase-seven-fixture", "utf8"));
const inventory = pool("inventory"), logistics = pool("logistics");
const base = "http://localhost:3105";
const reportDir = process.env.F10_VISUAL_DIR;
test.beforeAll(assertIsolation);
test.afterAll(() => Promise.all([inventory.end(), logistics.end(), auth.end(), orders.end()]));

async function capture(page: Page, id: string, surface = "vista") {
  if (!reportDir) return;
  mkdirSync(reportDir + "/" + id, { recursive: true });
  await page.screenshot({ path: reportDir + "/" + id + "/" + surface + ".png", animations: "disabled" });
}

function observe(id: string, data: object) {
  if (!reportDir) return;
  mkdirSync(reportDir + "/" + id, { recursive: true });
  writeFileSync(reportDir + "/" + id + "/efectos.json", JSON.stringify(data, null, 2) + "\n");
}

async function selectVariant(page: Page, index: number) {
  const variant = fixture.variants[index];
  await page.goto("/?q=" + encodeURIComponent(variant.sku));
  const card = page.getByRole("article").filter({ has: page.getByRole("heading", { name: fixture.product.name, exact: true }) });
  await card.getByRole("button", { name: "Elegir y agregar" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("combobox", { name: "Talla", exact: true }).selectOption(variant.size);
  await dialog.getByRole("combobox", { name: "Color", exact: true }).selectOption(variant.color);
  await dialog.getByRole("combobox", { name: "Material", exact: true }).selectOption(variant.material);
  return dialog;
}

async function checkout(page: Page, index: number, units: number) {
  const dialog = await selectVariant(page, index);
  await dialog.getByRole("button", { name: "Agregar a la bolsa", exact: true }).click();
  await dialog.getByRole("link", { name: /Ver bolsa/ }).click();
  for (let i = 1; i < units; i++) await page.getByRole("button", { name: "Sumar " + fixture.product.name }).click();
  if (units > 1) await expect(page.getByLabel(units + " unidades")).toBeVisible();
  await page.getByRole("radio", { name: new RegExp(fixture.branches[0].name) }).press("Space");
  const response = page.waitForResponse(r => new URL(r.url()).pathname === "/api/checkout" && r.request().method() === "POST");
  await page.getByRole("button", { name: "Confirmar pedido", exact: true }).click();
  return response;
}

async function stock(index: number) {
  const row = (await inventory.query("SELECT on_hand,reserved,revision FROM inventory_stock WHERE variant_id=$1 AND branch_id=$2", [fixture.variants[index].id, fixture.branches[0].id])).rows[0];
  return { onHand: Number(row.on_hand), reserved: Number(row.reserved), revision: Number(row.revision) };
}

test("USR-01 visitor searches and filters, sees variant information and meets access guard", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("searchbox").first();
  if (await search.count()) {
    await search.fill(fixture.product.name);
    await search.press("Enter");
  } else {
    await page.goto("/?q=" + encodeURIComponent(fixture.product.name));
  }
  await page.getByRole("combobox", { name: "Categoría", exact: true }).selectOption(fixture.product.category.slug);
  await expect(page).toHaveURL(/category=/);
  await page.getByRole("combobox", { name: "Marca", exact: true }).selectOption(fixture.product.brand.slug);
  const card = page.getByRole("article").filter({ has: page.getByRole("heading", { name: fixture.product.name, exact: true }) });
  await card.getByRole("button", { name: "Elegir y agregar" }).click();
  await expect(page.getByRole("dialog").getByRole("combobox", { name: "Talla", exact: true })).toBeVisible();
  await capture(page, "USR-01");
  await page.goto("/operations");
  await expect(page).toHaveURL(/\/login/);
});

test("USR-04 excessive and exhausted checkout keep the stock and reservations consistent", async ({ page, context }) => {
  const index = 7;
  await signIn(page, fixture.otherCustomerEmail, env.SEED_CUSTOMER_PASSWORD);
  const initial = await stock(index);
  expect(initial.onHand).toBe(1);
  expect((await checkout(page, index, 2)).status()).toBe(409);
  await expect(page.getByRole("alert").filter({hasText:/existencia|disponib|stock/i})).toBeVisible();
  const excessive = await stock(index);
  expect(excessive).toEqual(initial);
  await capture(page, "USR-04", "cantidad-superior");
  await page.getByRole("button", {name:"Restar " + fixture.product.name}).click();
  await expect(page.getByLabel("1 unidades")).toBeVisible();
  const completed = page.waitForResponse(r => new URL(r.url()).pathname === "/api/checkout" && r.request().method() === "POST");
  await page.getByRole("button", {name:"Confirmar pedido",exact:true}).click();
  expect((await completed).status()).toBe(201);
  await expect(page.getByRole("heading", {name:"Tu compra quedó registrada."})).toBeVisible();
  const depleted = await stock(index);
  expect(depleted).toMatchObject({onHand:0,reserved:0});
  await context.clearCookies();
  await signIn(page, "customer@departamental.local", env.SEED_CUSTOMER_PASSWORD);
  expect((await checkout(page, index, 1)).status()).toBe(409);
  await expect(page.getByRole("alert").filter({hasText:/existencia|disponib|stock/i})).toBeVisible();
  expect(await stock(index)).toEqual(depleted);
  await capture(page, "USR-04", "agotado");
  observe("USR-04", { initial, excessive, depleted, rejectedHttp:409 });
});

test("USR-05 and USR-10 cashier sells through UI and administrator sees an actual socket stock update", async ({ page, browser }) => {
  const index = 2, variant = fixture.variants[index];
  const adminContext = await browser.newContext({ baseURL: base, viewport: { width: 1440, height: 1000 } });
  try {
    const dashboard = await adminContext.newPage();
    const frames: string[] = [];
    dashboard.on("websocket", ws => ws.on("framereceived", frame => frames.push(String(frame.payload))));
    await signIn(dashboard, "admin@departamental.local", env.SEED_ADMIN_PASSWORD, "/dashboard");
    await dashboard.getByRole("combobox", {name:"Sucursal",exact:true}).selectOption(fixture.branches[0].id);
    await expect(dashboard.getByText("Actualización en tiempo real activa", {exact:true})).toBeVisible();
    const row = dashboard.locator("table").last().getByRole("row").filter({hasText:variant.sku});
    const before = await stock(index);
    const previous = before.onHand - before.reserved;
    await expect(row.getByRole("cell").nth(5)).toHaveText(String(previous));
    await signIn(page, "employee@departamental.local", env.SEED_EMPLOYEE_PASSWORD, "/operations/sales");
    await page.getByLabel("Sucursal de venta").selectOption(fixture.branches[0].id);
    await page.getByLabel("Buscar producto o SKU").fill(variant.sku);
    await page.locator("article").filter({hasText:variant.sku}).getByRole("button",{name:/Agregar/}).click();
    const outcome = page.waitForResponse(r=>r.url().endsWith("/api/operations/sales")&&r.request().method()==="POST");
    await page.getByRole("button",{name:/Confirmar venta/}).click();
    const response = await outcome;
    expect(response.status()).toBe(201);
    const sale = (await response.json()).order;
    await expect(page.getByText(/Venta confirmada/).first()).toBeVisible();
    await expect(row.getByRole("cell").nth(5)).toHaveText(String(previous - 1));
    await expect.poll(()=>frames.some(frame=>frame.includes("stock.updated")&&frame.includes(variant.id))).toBe(true);
    const after = await stock(index);
    expect(after).toMatchObject({onHand:before.onHand-1,reserved:before.reserved});
    const persisted = (await orders.query("SELECT channel,status FROM orders WHERE id=$1", [sale.id])).rows[0];
    expect(persisted).toEqual({channel:"PHYSICAL",status:"CONFIRMED"});
    expect((await logistics.query("SELECT COUNT(*)::int AS n FROM logistics_shipments WHERE order_id=$1",[sale.id])).rows[0].n).toBe(0);
    await capture(page,"USR-05");
    await capture(dashboard,"USR-10");
    observe("USR-05",{before,after,persisted,shipments:0});
    observe("USR-10",{event:"stock.updated",before:previous,after:previous-1,reload:false});
  } finally {
    await adminContext.close();
  }
});

test("USR-03 USR-07 USR-08 USR-09 purchase, assigned work, courier restriction and delivery", async ({ page, browser }) => {
  const opened = await checkoutAfterLogin(page);
  const order = (await opened.json()).order;
  await expect(page.getByRole("heading", {name:"Tu compra quedó registrada."})).toBeVisible();
  await page.getByRole("link", {name:"Ver mis pedidos"}).click();
  await page.goto("/orders/" + order.id);
  await expect(page.getByRole("heading",{name:"Detalle de pedido"})).toBeVisible();
  await capture(page,"USR-03");
  const operation = await browser.newContext({baseURL:base});
  const unassigned = await browser.newContext({baseURL:base});
  const assigned = await browser.newContext({baseURL:base});
  try {
    const op = await operation.newPage();
    await signIn(op,"admin@departamental.local",env.SEED_ADMIN_PASSWORD,"/operations");
    const card = op.getByRole("button").filter({hasText:order.id.slice(0,8).toUpperCase()});
    await expect(card).toBeVisible({timeout:25000});
    await card.click();
    const rows = await logistics.query("SELECT id,version FROM logistics_shipments WHERE order_id=$1",[order.id]);
    const shipment = rows.rows[0];
    const endpoint = "/api/operations/shipments/" + shipment.id + "/status";
    await op.getByRole("combobox",{name:/Repartidor habilitado/}).selectOption(fixture.employeeId);
    await op.getByLabel("Dirección de entrega").fill("Destino ficticio QA, Centro CDMX");
    await pressStatus(op,op.getByRole("button",{name:/Guardar asignación/}),"/tracking");
    await expect(op.getByText("Seguimiento configurado",{exact:true})).toBeVisible();
    const worker = await assigned.newPage();
    await signIn(worker,fixture.assignedEmployeeEmail,env.SEED_EMPLOYEE_PASSWORD,"/operations");
    const workerCard = worker.getByRole("button").filter({hasText:order.id.slice(0,8).toUpperCase()});
    await workerCard.click();
    const workerDetail = worker.getByRole("complementary",{name:/Detalle del envío/});
    const invalid = await worker.request.patch(endpoint,{headers:{Origin:base},data:{status:"SHIPPED",version:shipment.version+1}});
    expect(invalid.status()).toBe(409);
    await pressStatus(worker,workerDetail.getByRole("button",{name:"Iniciar empaque",exact:true}),"/status");
    await expect.poll(async()=>(await logistics.query("SELECT status FROM logistics_shipments WHERE id=$1",[shipment.id])).rows[0].status).toBe("PACKING");
    if (!(await workerDetail.getByRole("button",{name:"Marcar como enviado",exact:true}).isVisible())) await workerCard.click();
    await pressStatus(worker,workerDetail.getByRole("button",{name:"Marcar como enviado",exact:true}),"/status");
    await capture(worker,"USR-07");
    const stranger=await unassigned.newPage();
    await signIn(stranger,fixture.otherEmployeeEmail,env.SEED_EMPLOYEE_PASSWORD,"/delivery");
    await expect(stranger.getByRole("heading",{name:"No tienes entregas activas"})).toBeVisible();
    const shipped=(await logistics.query("SELECT status,version FROM logistics_shipments WHERE id=$1",[shipment.id])).rows[0];
    expect(shipped.status).toBe("SHIPPED");
    const denied=await stranger.request.patch(endpoint,{headers:{Origin:base},data:{status:"DELIVERED",version:shipped.version}});
    expect(denied.status()).toBe(403);
    await capture(stranger,"USR-09");
    observe("USR-09",{shipmentVisibleInDelivery:false,deliverHttp:403});
    await worker.goto("/delivery");
    await worker.bringToFront();
    await worker.getByLabel("Envío asignado").selectOption(shipment.id);
    await worker.getByLabel("Origen de ubicación").selectOption("DEMO");
    const location = worker.waitForResponse(r=>new URL(r.url()).pathname==="/api/delivery/location"&&r.request().method()==="POST");
    await worker.getByRole("button",{name:"Iniciar publicación"}).click();
    expect((await location).ok()).toBe(true);
    await expect(worker.getByRole("status")).toContainText("Publicando ubicaciones ficticias");
    await worker.getByRole("button",{name:"Detener",exact:true}).click();
    worker.once("dialog",dialog=>dialog.accept());
    await pressStatus(worker,worker.getByRole("button",{name:"Confirmar paquete entregado",exact:true}),"/status");
    await expect(worker.getByRole("heading",{name:"No tienes entregas activas"})).toBeVisible();
    await expect(worker.getByText(/Entrega confirmada/).first()).toBeVisible();
    const final = (await logistics.query("SELECT status,version FROM logistics_shipments WHERE id=$1",[shipment.id])).rows[0];
    expect(final).toEqual({status:"DELIVERED",version:shipped.version+1});
    await capture(worker,"USR-08");
    observe("USR-07",{invalidHttp:409,afterDispatch:shipped.status});
    observe("USR-08",{...final,ackVisible:true});
  } finally {
    await Promise.all([operation.close(),unassigned.close(),assigned.close()]);
  }
});

async function checkoutAfterLogin(page: Page) {
  await signIn(page,"customer@departamental.local",env.SEED_CUSTOMER_PASSWORD);
  const response=await checkout(page,1,2);
  expect(response.status()).toBe(201);
  return response;
}

async function pressStatus(page: Page, button: ReturnType<Page["getByRole"]>, suffix: string) {
  const outcome=page.waitForResponse(r=>new URL(r.url()).pathname.endsWith(suffix)&&r.request().method()==="PATCH");
  await button.click();
  expect((await outcome).status()).toBe(200);
}

test("USR-11 customer is denied operations and socket access, then signs out through UI", async ({page})=>{
  await signIn(page,"customer@departamental.local",env.SEED_CUSTOMER_PASSWORD,"/account");
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/forbidden$/);
  await capture(page,"USR-11");
  expect((await page.request.get("/api/operations/shipments")).status()).toBe(403);
  expect((await page.request.post("/api/operations/sales",{headers:{Origin:base},data:{}})).status()).toBe(403);
  const subscription=await page.evaluate(() => new Promise<string>(resolve => {
    const socket=new WebSocket("ws://localhost:8005/realtime/socket.io/?EIO=4&transport=websocket");
    const timer=setTimeout(()=>finish("TIMEOUT"),6000);
    function finish(result:string) { clearTimeout(timer); socket.close(); resolve(result); }
    socket.onmessage=({data})=>{
      if (typeof data !== "string") return;
      if (data.startsWith("0")) socket.send("40");
      else if (data.startsWith("44") && data.includes("UNAUTHORIZED")) finish("UNAUTHORIZED");
      else if (data.startsWith("40")) finish("CONNECTED");
    };
    socket.onerror=()=>finish("TRANSPORT_ERROR");
  }));
  expect(subscription).toBe("UNAUTHORIZED");
  await page.goto("/account");
  await page.getByRole("button",{name:/Menú de cuenta/}).click();
  await page.getByRole("button",{name:"Cerrar sesión",exact:true}).click();
  await page.getByRole("dialog").getByRole("button",{name:"Cerrar sesión",exact:true}).click();
  await expect.poll(async()=> (await page.context().cookies(base)).some(cookie => cookie.name === "departamental_access" || cookie.name === "departamental_refresh")).toBe(false);
  await page.goto("/account");
  await expect(page).toHaveURL(/\/login/);
  observe("USR-11",{operationsRead:403,physicalSale:403,socketSubscription:subscription,signedOut:true});
});
