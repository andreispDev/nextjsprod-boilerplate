import { expect, it } from "vitest";

import { securityHeaders } from "./security-headers";

const csp = (isDev: boolean) =>
  securityHeaders(isDev).find((h) => h.key === "Content-Security-Policy")
    ?.value;

it("allows eval in development only", () => {
  expect(csp(true)).toContain("'unsafe-eval'");
  expect(csp(false)).not.toContain("'unsafe-eval'");
});
