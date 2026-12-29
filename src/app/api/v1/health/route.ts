import { connection } from "next/server";
import { getAppDb } from "@/db/app";

const headers = { "Cache-Control": "no-store" };

/** Reports whether the web app can reach the database. Never exposes the reason to the caller. */
export async function GET() {
  await connection();
  try {
    await (await getAppDb()).command({ ping: 1 });
    return Response.json({ status: "ok", database: "connected" }, { headers });
  } catch (error) {
    // Driver messages can contain host names, so only the error type is logged.
    console.error("health: database unavailable", error instanceof Error ? error.name : "unknown");
    return Response.json({ status: "error", database: "unavailable" }, { status: 503, headers });
  }
}
