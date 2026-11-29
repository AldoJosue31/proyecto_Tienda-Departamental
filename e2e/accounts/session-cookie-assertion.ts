import { expect, type BrowserContext } from "@playwright/test";

type SessionCookie = Pick<Awaited<ReturnType<BrowserContext["cookies"]>>[number], "name" | "httpOnly">;

export function expectHttpOnlySessionCookies(cookies: readonly SessionCookie[]) {
  for (const name of ["departamental_access", "departamental_refresh"]) {
    const matches = cookies.filter(cookie => cookie.name === name);
    // Keep cookie values out of assertion failures.
    expect(matches.map(cookie => cookie.httpOnly), name).toEqual([true]);
  }
}
