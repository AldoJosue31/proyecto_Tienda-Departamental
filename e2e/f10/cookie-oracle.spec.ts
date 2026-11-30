import { expect, test } from "@playwright/test";
import { expectHttpOnlySessionCookies } from "../accounts/session-cookie-assertion";

const ACCESS = "departamental_access";
const REFRESH = "departamental_refresh";
const origin = "https://cookie-oracle.example.test/";

for (const { scenario, names, httpOnly, valid, original } of [
  { scenario: "missing access", names: [REFRESH], httpOnly: true, valid: false, original: true },
  { scenario: "missing refresh", names: [ACCESS], httpOnly: true, valid: false, original: true },
  { scenario: "missing both", names: [], httpOnly: true, valid: false, original: true },
  { scenario: "both HttpOnly cookies", names: [ACCESS, REFRESH], httpOnly: true, valid: true, original: true },
  { scenario: "both present without HttpOnly", names: [ACCESS, REFRESH], httpOnly: false, valid: false, original: false },
]) {
  test("cookie oracle in Chromium: " + scenario, async ({ context, page }) => {
    await context.route(origin, route => route.fulfill({ status: 200, body: "Synthetic cookie fixture" }));
    await context.addCookies(names.map(name => ({ name, value: "synthetic-fixture", url: origin, httpOnly, secure: true })));
    await page.goto(origin);
    const cookies = await context.cookies(origin);
    expect(cookies.map(cookie => cookie.name).sort()).toEqual([...names].sort());
    expect(cookies.filter(cookie => /departamental_(access|refresh)/.test(cookie.name)).every(cookie => cookie.httpOnly)).toBe(original);
    if (valid) {
      expectHttpOnlySessionCookies(cookies);
    } else {
      expect(() => expectHttpOnlySessionCookies(cookies)).toThrow();
    }
  });
}
