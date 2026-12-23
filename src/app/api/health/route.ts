import { connection } from "next/server";

/** Liveness probe. Keep it free of database or third-party calls. */
export async function GET() {
  await connection();
  return Response.json(
    { status: "ok" },
    { headers: { "Cache-Control": "no-store" } },
  );
}
