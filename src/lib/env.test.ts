import { describe, expect, it } from "vitest";

import { getPublicEnv, getServerEnv } from "./env";

describe("env", () => {
  it("applies defaults", () => {
    expect(getServerEnv({}).LOG_LEVEL).toBe("info");
    expect(getPublicEnv({}).NEXT_PUBLIC_SITE_URL).toBe("http://localhost:3000");
  });

  it("names the invalid variable", () => {
    expect(() => getServerEnv({ LOG_LEVEL: "loud" })).toThrow(/LOG_LEVEL/);
    expect(() => getPublicEnv({ NEXT_PUBLIC_SITE_URL: "nope" })).toThrow(
      /NEXT_PUBLIC_SITE_URL/,
    );
  });
});
