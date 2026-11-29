import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
import { api, login, pool, until } from "../../scripts/release-test-support.mjs";

const auth = pool("auth"), inventory = pool("inventory");
try {
  const admin = await login("admin");
  const options = { token: admin.accessToken, method: "POST" };
  const suffix = randomUUID().slice(0, 8);
  const branches = (await api("/inventory/branches", { token: admin.accessToken })).body.branches.slice(0, 2);
  const created = await api("/products", { ...options, body: { name: "Prenda QA " + suffix, category: { name: "Moda QA" }, brand: { name: "Universidad QA" }, description: "Artículo ficticio de simulación." } });
  assert.equal(created.status, 201);
  const product = created.body.product, variants = [];
  for (const size of ["S", "M"]) for (const color of ["Azul", "Negro"]) for (const material of ["Algodón", "Lino"]) {
    const response = await api("/products/" + product.id + "/variants", { ...options, body: { sku: "F10-" + suffix + "-" + size + color[0] + material[0], size, color, material, listPrice: 137, currency: "MXN" } });
    assert.equal(response.status, 201);
    const variant = response.body.variant;
    variants.push(variant);
    const quantity = variants.length === 8 ? 1 : 7;
    const move = await api("/inventory/movements", { ...options, body: {
      variantId: variant.id, branchId: branches[0].id, type: "RECEIPT", quantity, reorderPoint: 2,
      catalogSnapshot: { productName: product.name, sku: variant.sku, variantLabel: variant.label },
    } });
    assert.equal(move.status, 201);
  }
  const otherCustomerEmail = "qa-cliente-" + suffix + "@example.test";
  const otherEmployeeEmail = "qa-reparto-" + suffix + "@example.test";
  const assignedEmployeeEmail = "qa-asignado-" + suffix + "@example.test", employeeId = randomUUID();
  for (const [id,email,source,name] of [
    [randomUUID(), otherCustomerEmail, "customer", "Cliente QA auxiliar"],
    [randomUUID(), otherEmployeeEmail, "employee", "Repartidor QA auxiliar"],
    [employeeId, assignedEmployeeEmail, "employee", "Repartidor QA asignado"],
  ]) {
    const row=await auth.query("INSERT INTO auth_users(id,email,name,password_hash,role,is_active,onboarding_status,email_verified_at,verification_source) SELECT $1,$2,$3,password_hash,role,TRUE,'READY',NOW(),'TEST_FIXTURE' FROM auth_users WHERE email=$4",[id,email,name, source+"@departamental.local"]);
    assert.equal(row.rowCount, 1);
  }
  await until(async () => (await api("/products?search=" + encodeURIComponent(product.name))).body.items?.find(p => p.id === product.id)?.variants.length === variants.length);
  const stock = await inventory.query("SELECT COUNT(*)::int AS n FROM inventory_stock WHERE variant_id=ANY($1::uuid[]) AND branch_id=$2", [variants.map(v=>v.id), branches[0].id]);
  assert.equal(stock.rows[0].n, variants.length);
  const fixture = { product, variants, branches, otherCustomerEmail, otherEmployeeEmail, assignedEmployeeEmail, employeeId };
  writeFileSync(".env.phase-seven-fixture", JSON.stringify(fixture), { mode: 0o600 });
  console.log("Fixture F10: 8 variantes, 2 sucursales, 3 identidades auxiliares; solo proyecto aislado.");
} finally {
  await Promise.all([auth.end(), inventory.end()]);
}
