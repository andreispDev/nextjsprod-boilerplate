import { getServerEnv } from "@/lib/env";

// Next.js keeps the process alive when the instrumentation hook throws, so exit
// explicitly: a misconfigured deployment should fail at startup.
try {
  getServerEnv();
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
}
