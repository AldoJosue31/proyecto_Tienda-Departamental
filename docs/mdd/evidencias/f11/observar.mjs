import assert from "node:assert/strict";
import { readFileSync, writeFileSync } from "node:fs";
import { api, docker, login, pool, project, until } from "../../../../scripts/release-test-support.mjs";

const fixture = JSON.parse(readFileSync(".env.phase-seven-fixture", "utf8"));
const logistics = pool("logistics");
const inventory = pool("inventory");
const output = process.argv[2];
assert.ok(output);

try {
  const { rows: [shipment, unexpected] } = await logistics.query(
    "SELECT * FROM logistics_shipments WHERE status = 'DELIVERED' AND items @> $1::jsonb",
    [JSON.stringify([{ variantId: fixture.variants[1].id }])],
  );
  assert.ok(shipment && !unexpected);
  const admin = await login("admin");
  const customer = await login("customer");
  const endpoint = `/shipments/${shipment.id}`;
  const operational = await api(endpoint, { token: admin.accessToken });
  const personal = await api(endpoint, { token: customer.accessToken });
  assert.equal(operational.status, 200);
  assert.equal(personal.status, 200);

  const { rows: history } = await logistics.query(`SELECT id, from_status AS "fromStatus", to_status AS "toStatus",
    actor_id AS "actorId", actor_role AS "actorRole", source, created_at AS "createdAt"
    FROM logistics_shipment_transitions WHERE shipment_id = $1 ORDER BY created_at DESC, id DESC`, [shipment.id]);
  const { rows: [courier] } = await logistics.query("SELECT * FROM logistics_couriers WHERE id = $1", [shipment.courier_id]);
  const location = {
    latitude: Number(courier.last_latitude), longitude: Number(courier.last_longitude),
    recordedAt: courier.last_location_at.toISOString(), source: courier.last_location_source,
  };
  assert.equal(location.source, "DEMO");
  assert.equal(shipment.version, 5);
  assert.ok(shipment.created_at <= shipment.packed_at && shipment.packed_at <= shipment.shipped_at && shipment.shipped_at <= shipment.delivered_at);
  assert.deepEqual(history.map(({ fromStatus, toStatus, actorRole, source }) => [fromStatus, toStatus, actorRole, source]), [
    ["SHIPPED", "DELIVERED", "EMPLOYEE", "OPERATIONS"], ["PACKING", "SHIPPED", "EMPLOYEE", "OPERATIONS"],
    ["PENDING", "PACKING", "EMPLOYEE", "OPERATIONS"], ["PENDING", "PENDING", "ADMIN", "OPERATIONS"],
    [null, "PENDING", null, "ORDER_EVENT"],
  ]);
  assert.deepEqual(operational.body, {
    shipment: {
      id: shipment.id, orderId: shipment.order_id, customerId: shipment.customer_id, branchId: shipment.branch_id,
      channel: shipment.channel, currency: shipment.currency, total: Number(shipment.total), items: shipment.items,
      status: "DELIVERED", version: 5, courierId: shipment.courier_id, packedAt: shipment.packed_at.toISOString(),
      shippedAt: shipment.shipped_at.toISOString(), deliveredAt: shipment.delivered_at.toISOString(), cancelledAt: null,
      createdAt: shipment.created_at.toISOString(), updatedAt: shipment.updated_at.toISOString(),
    },
    transitions: history.map(entry => ({ ...entry, createdAt: entry.createdAt.toISOString() })),
    tracking: {
      courier: { id: courier.id, name: courier.display_name }, location,
      locationFreshness: "RECENT", deliveryAddress: shipment.delivery_address,
    },
  });
  assert.deepEqual(personal.body, {
    shipment: operational.body.shipment,
    transitions: operational.body.transitions.map(entry => ({ ...entry, actorId: null, actorRole: null })),
  });

  const outbox = await until(async () => {
    const { rows } = await logistics.query(`SELECT event_type, payload, published_at FROM logistics_outbox_events
      WHERE payload->>'shipmentId' = $1 ORDER BY occurred_at, id`, [shipment.id]);
    const status = rows.filter(row => row.event_type === "shipment.status.changed.v1");
    const tracking = rows.filter(row => row.event_type === "shipment.tracking.updated.v1");
    return status.length === 4 && tracking.length && rows.every(row => row.published_at) && { status, tracking };
  });
  assert.deepEqual(outbox.status.map(({ payload }) => [payload.previousStatus, payload.status, payload.version]), [
    [null, "PENDING", 1], ["PENDING", "PACKING", 3], ["PACKING", "SHIPPED", 4], ["SHIPPED", "DELIVERED", 5],
  ]);
  const lastTracking = outbox.tracking.at(-1);
  assert.deepEqual(lastTracking.payload, { shipmentId: shipment.id, courierId: courier.id, location, updatedAt: location.recordedAt });

  const { rows: [balance] } = await inventory.query(`SELECT on_hand, reserved, reorder_point FROM inventory_stock
    WHERE variant_id = $1 AND branch_id = $2`, [fixture.variants[7].id, fixture.branches[0].id]);
  assert.deepEqual(balance, { on_hand: 1, reserved: 0, reorder_point: 2 });
  const low = await api("/inventory/low-stock", { token: admin.accessToken });
  assert.equal(low.status, 200);
  assert.ok(low.body.items.some(item => item.variantId === fixture.variants[7].id && item.available === 1));

  const bindings = JSON.parse(docker("exec", `${project}-rabbitmq-1`, "rabbitmqctl", "-q", "list_bindings",
    "source_name", "destination_name", "routing_key", "--formatter", "json"));
  const stockBinding = bindings.find(binding => binding.source_name === "departamental.events"
    && binding.destination_name === "realtime.inventory-stock.v1" && binding.routing_key === "inventory.stock.changed.v1");
  assert.ok(stockBinding);

  const identifiers = new Map();
  const datePattern = /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/;
  const uuidPattern = /^[\da-f]{8}(?:-[\da-f]{4}){3}-[\da-f]{12}$/i;
  const timestamps = new Map();
  const suffix = fixture.product.name.slice(-8);
  function normalize(value) {
    if (Array.isArray(value)) return value.map(normalize);
    if (value && typeof value === "object") {
      return Object.fromEntries(Object.keys(value).sort().map(key => [key, normalize(value[key])]));
    }
    if (typeof value !== "string") return value;
    if (uuidPattern.test(value)) {
      if (!identifiers.has(value)) identifiers.set(value, `id-${identifiers.size + 1}`);
      return identifiers.get(value);
    }
    if (datePattern.test(value)) {
      if (!timestamps.has(value)) timestamps.set(value, `time-${timestamps.size + 1}`);
      return timestamps.get(value);
    }
    if (value === fixture.product.name || fixture.variants.some(variant => variant.sku === value)) {
      return value.replace(suffix, "FIXTURE");
    }
    return value;
  }
  const published = ({ event_type: type, payload, published_at }) => ({ type, payload, published: published_at !== null });
  writeFileSync(output, JSON.stringify(normalize({
    operational, personal, stock: { status: low.status, balance, listed: true }, stockBinding,
    statusOutbox: outbox.status.map(published), trackingOutbox: published(lastTracking),
  }), null, 2) + "\n");
  console.log("HTTP operativo y CUSTOMER, historial, outbox confirmado, bajo stock SQL y binding AMQP cotejados.");
} finally {
  await Promise.all([logistics.end(), inventory.end()]);
}
