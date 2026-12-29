import type { Db, MongoClient } from "mongodb";
import { createClient, readConfig } from "../db/client.ts";

/** Runs a script against the configured database. Prints errors without the connection string. */
export async function run(job: (db: Db, client: MongoClient) => Promise<void>): Promise<void> {
  let client: MongoClient | undefined;
  try {
    const { uri, dbName } = readConfig();
    client = createClient(uri);
    await client.connect();
    await job(client.db(dbName), client);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    console.error(`ไม่สำเร็จ: ${message.replace(/mongodb(\+srv)?:\/\/\S+/g, "[ซ่อน]")}`);
    process.exitCode = 1;
  } finally {
    await client?.close();
  }
}
