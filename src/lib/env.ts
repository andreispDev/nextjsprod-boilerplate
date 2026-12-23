import { z } from "zod";

const serverSchema = z.object({
  LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).default("info"),
});

const publicSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
});

function parse<T extends z.ZodType>(schema: T, values: unknown): z.output<T> {
  const result = schema.safeParse(values);
  if (!result.success) {
    throw new Error(
      `Invalid environment variables:\n${z.prettifyError(result.error)}`,
    );
  }
  return result.data;
}

type Source = Record<string, string | undefined>;

/** Read at runtime, so one build can run in several environments. Server only. */
export function getServerEnv(source: Source = process.env) {
  return parse(serverSchema, source);
}

/** Inlined at build time. Each variable must be referenced literally here. */
export function getPublicEnv(
  source: Source = { NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL },
) {
  return parse(publicSchema, source);
}
