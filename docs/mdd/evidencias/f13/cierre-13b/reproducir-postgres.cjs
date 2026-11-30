const assert = require("node:assert/strict");
const { execFileSync } = require("node:child_process");
const { randomBytes, randomUUID } = require("node:crypto");
const { realpathSync } = require("node:fs");
const { createRequire } = require("node:module");
const { tmpdir } = require("node:os");
const path = require("node:path");
const { setTimeout: wait } = require("node:timers/promises");

const root = realpathSync(process.argv[2]);
assert.equal(path.dirname(root), realpathSync(tmpdir()));
assert.match(path.basename(root), /^mdd-f13b-crm-/);
const crm = path.join(root, "services/crm-service");
const requireCrm = createRequire(path.join(crm, "package.json"));
requireCrm("reflect-metadata");
const { Module } = requireCrm("@nestjs/common");
const { NestFactory, APP_FILTER } = requireCrm("@nestjs/core");
const { sign } = requireCrm("jsonwebtoken");
const { Pool } = requireCrm("pg");
const { DatabaseService, DATABASE_CONFIG } = requireCrm("./dist/database/database.service.js");
const { CrmController } = requireCrm("./dist/crm/crm.controller.js");
const { CrmService } = requireCrm("./dist/crm/crm.service.js");
const { CrmAuthorityService } = requireCrm("./dist/crm/crm-authority.service.js");
const { AuthStatusClient } = requireCrm("./dist/auth/auth-status.client.js");
const { CRM_RUNTIME_CONFIG, TokenService } = requireCrm("./dist/auth/token.service.js");
const { AUTH_JWT_ISSUER } = requireCrm("./dist/config/environment.js");
const { JwtAuthGuard } = requireCrm("./dist/common/jwt-auth.guard.js");
const { RolesGuard } = requireCrm("./dist/common/roles.guard.js");
const { HttpExceptionFilter } = requireCrm("./dist/common/http-exception.filter.js");

const ephemeralId = randomUUID();
const password = randomBytes(24).toString("base64url");
const accessSecret = randomBytes(32);
const db = "crm_f13b";
const docker = (args, env = process.env) => execFileSync("docker", args, { env, encoding: "utf8", timeout: 60000 }).trim();
const git = (...args) => execFileSync("git", args, { cwd: root, encoding: "utf8" }).trim();
const image = docker(["image", "inspect", "postgres:16-alpine", "--format", "{{.Id}}"]);
assert.match(image, /^sha256:[a-f\d]{64}$/);
const id = docker([
  "run", "--rm", "--pull=never", "-d", "--label", `mdd.f13b.owner=${ephemeralId}`,
  "--publish", "127.0.0.1::5432", "--tmpfs", "/var/lib/postgresql/data",
  "--env", `POSTGRES_DB=${db}`, "--env", `POSTGRES_USER=${db}`, "--env", "POSTGRES_PASSWORD", image,
], { ...process.env, POSTGRES_PASSWORD: password });

async function run() {
  let app;
  let probe;
  try {
    assert.match(id, /^[a-f\d]{64}$/);
    const port = docker(["port", id, "5432/tcp"]);
    assert.match(port, /^127\.0\.0\.1:\d+$/);
    const databaseUrl = `postgresql://${db}:${password}@${port}/${db}`;
    probe = new Pool({ connectionString: databaseUrl, connectionTimeoutMillis: 1000 });
    let ready = false;
    for (let attempt = 0; attempt < 45; attempt++) {
      try { await probe.query("SELECT 1"); ready = true; break; } catch { await wait(500); }
    }
    assert.ok(ready, "Disposable PostgreSQL did not become ready.");
    execFileSync(process.execPath, ["dist/database/migrate.js"], {
      cwd: crm, env: { ...process.env, DATABASE_URL: databaseUrl, DATABASE_SSL: "false" }, timeout: 30000,
    });

    const customerId = randomUUID();
    const adminId = randomUUID();
    let authorityCalls = 0;
    class ProbeModule {}
    Module({ controllers: [CrmController], providers: [
      { provide: DATABASE_CONFIG, useValue: { databaseUrl, databaseSsl: false } },
      { provide: CRM_RUNTIME_CONFIG, useValue: { accessSecret } },
      { provide: AuthStatusClient, useValue: { isActive: async () => true } },
      { provide: CrmAuthorityService, useValue: { snapshot: async () => {
        authorityCalls++;
        return {
          referenceAt: "2026-11-29T00:00:00Z", users: [{ id: customerId, createdAt: "2025-01-01T00:00:00Z" }],
          customers: [{ customerId, lastPurchaseAt: null }],
        };
      } } },
      { provide: APP_FILTER, useClass: HttpExceptionFilter },
      CrmService, DatabaseService, TokenService, JwtAuthGuard, RolesGuard,
    ] })(ProbeModule);
    app = await NestFactory.create(ProbeModule, { logger: false, abortOnError: false });
    const database = app.get(DatabaseService);
    const realTransaction = database.withTransaction.bind(database);
    let transactions = 0;
    database.withTransaction = operation => { transactions++; return realTransaction(operation); };
    await app.listen(0, "127.0.0.1");
    const url = new URL("/campaigns", await app.getUrl());

    const token = (role, sub) => sign({ role }, accessSecret, {
      issuer: AUTH_JWT_ISSUER, subject: sub, jwtid: randomUUID(), expiresIn: "5m", algorithm: "HS256",
    });
    const admin = token("ADMIN", adminId);
    const input = {
      months: 3, couponCode: "F13B-REAL", validUntil: "2099-01-01T00:00:00Z",
      discountType: "PERCENTAGE", discountValue: 10, targetScope: "ALL",
    };
    const request = async ({ key, authorization, body = input }) => {
      const headers = new Headers({ "Content-Type": "application/json" });
      if (key !== undefined) headers.set("Idempotency-Key", key);
      if (authorization) headers.set("Authorization", `Bearer ${authorization}`);
      const response = await fetch(url, { method: "POST", headers, body: JSON.stringify(body), signal: AbortSignal.timeout(10000) });
      return { status: response.status, body: await response.json() };
    };
    const counts = async () => (await probe.query(`SELECT
      (SELECT count(*)::int FROM crm_campaigns) AS campaigns,
      (SELECT count(*)::int FROM crm_campaign_recipients) AS recipients,
      (SELECT count(*)::int FROM crm_campaign_outbox_events) AS outbox,
      (SELECT count(*)::int FROM crm_campaign_outbox_events WHERE published_at IS NOT NULL OR delivery_attempts > 0) AS dispatches`)).rows[0];

    const empty = { campaigns: 0, recipients: 0, outbox: 0, dispatches: 0 };
    assert.deepEqual(await counts(), empty);
    const rejected = [];
    for (const test of [
      { name: "anonymous", status: 401, code: "UNAUTHORIZED" },
      { name: "employee", authorization: token("EMPLOYEE", randomUUID()), status: 403, code: "FORBIDDEN" },
      { name: "customer", authorization: token("CUSTOMER", randomUUID()), status: 403, code: "FORBIDDEN" },
      { name: "missing", authorization: admin, status: 400, code: "IDEMPOTENCY_KEY_REQUIRED" },
      { name: "empty", authorization: admin, key: "", status: 400, code: "IDEMPOTENCY_KEY_REQUIRED" },
      { name: "whitespace-only", authorization: admin, key: " \t ", status: 400, code: "IDEMPOTENCY_KEY_REQUIRED" },
      { name: "overlong", authorization: admin, key: "x".repeat(201), status: 400, code: "VALIDATION_ERROR" },
    ]) {
      const result = await request(test);
      assert.equal(result.status, test.status, test.name);
      assert.equal(result.body.code, test.code, test.name);
      assert.equal(transactions, 0, test.name);
      assert.equal(authorityCalls, 0, test.name);
      assert.deepEqual(await counts(), empty, test.name);
      rejected.push({ case: test.name, status: result.status, code: result.body.code, transactions });
    }

    const key = "x".repeat(200);
    const stored = { campaigns: 1, recipients: 1, outbox: 1, dispatches: 0 };
    const first = await request({ key, authorization: admin });
    assert.equal(first.status, 202);
    assert.match(first.body.campaign.id, /^[a-f\d-]{36}$/);
    assert.equal(first.body.campaign.status, "QUEUED");
    assert.deepEqual(await counts(), stored);
    const replay = await request({ key, authorization: admin });
    assert.equal(replay.status, 202);
    assert.deepEqual(replay.body, first.body);
    assert.deepEqual(await counts(), stored);
    const conflict = await request({ key, authorization: admin, body: { ...input, discountValue: 20 } });
    assert.equal(conflict.status, 409);
    assert.equal(conflict.body.code, "IDEMPOTENCY_KEY_REUSED");
    assert.deepEqual(await counts(), stored);
    assert.equal(authorityCalls, 1);

    return {
      sha: git("rev-parse", "HEAD"), tree: git("rev-parse", "HEAD^{tree}"), image,
      rejected, rejectedCounts: empty,
      accepted: { validStatus: first.status, replayStatus: replay.status, sameCampaign: true, conflictStatus: conflict.status,
        conflictCode: conflict.body.code, counts: stored, authorityCalls, transactions },
      scope: "Real CRM HTTP, guards, service and PostgreSQL; synthetic identity status and customer directory; no broker, SMTP, BFF or Gateway",
    };
  } finally {
    try {
      await Promise.all([app?.close(), probe?.end()]);
    } finally {
      const owner = docker(["inspect", id, "--format", '{{ index .Config.Labels "mdd.f13b.owner" }}']);
      assert.equal(owner, ephemeralId);
      docker(["rm", "-f", id]);
    }
  }
}

run().then(report => console.log(JSON.stringify({ ...report, disposed: true }, null, 2))).catch(error => {
  console.error(`F13-B isolated CRM probe failed (${error.code ?? error.name}).`);
  process.exitCode = 1;
});
