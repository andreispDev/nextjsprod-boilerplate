import { getServerEnv } from "./env";

const levels = { debug: 10, info: 20, warn: 30, error: 40 } as const;
type Level = keyof typeof levels;
type Fields = Record<string, unknown>;

function write(level: Level, message: string, fields: Fields = {}) {
  if (levels[level] < levels[getServerEnv().LOG_LEVEL]) return;
  const line = JSON.stringify({
    ...fields,
    level,
    time: new Date().toISOString(),
    message,
  });
  console[level](line);
}

/** Server-side structured logger: one JSON object per line. */
export const logger = {
  debug: (message: string, fields?: Fields) => write("debug", message, fields),
  info: (message: string, fields?: Fields) => write("info", message, fields),
  warn: (message: string, fields?: Fields) => write("warn", message, fields),
  error: (message: string, fields?: Fields) => write("error", message, fields),
};
