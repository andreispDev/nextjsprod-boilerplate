import { expect, it, vi } from "vitest";

import { logger } from "./logger";

it("writes one JSON line and lets no field overwrite the level", () => {
  const spy = vi.spyOn(console, "error").mockImplementation(() => {});
  logger.error("boom", { path: "/x", level: "debug" });

  expect(spy).toHaveBeenCalledOnce();
  expect(JSON.parse(String(spy.mock.calls[0]?.[0]))).toMatchObject({
    level: "error",
    message: "boom",
    path: "/x",
  });
});

it("drops messages below LOG_LEVEL", () => {
  vi.stubEnv("LOG_LEVEL", "error");
  const spy = vi.spyOn(console, "info").mockImplementation(() => {});
  logger.info("quiet");

  expect(spy).not.toHaveBeenCalled();
});
