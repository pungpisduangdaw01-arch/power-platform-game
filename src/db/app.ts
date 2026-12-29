import { attachDatabasePool } from "@vercel/functions";
import type { Db, MongoClient } from "mongodb";
import { createClient, readConfig } from "./client.ts";

// Kept on globalThis so hot reload in `next dev` reuses the pool instead of opening a new one.
const store = globalThis as typeof globalThis & { appMongoClient?: Promise<MongoClient> };

async function connect(uri: string): Promise<MongoClient> {
  // The Free cluster allows 500 connections in total, shared by every instance.
  const client = createClient(uri, { maxPoolSize: 10, maxIdleTimeMS: 5_000, serverSelectionTimeoutMS: 5_000 });
  attachDatabasePool(client);
  try {
    return await client.connect();
  } catch (error) {
    // A client whose first connection failed stays closed for good, so the next call needs a new one.
    store.appMongoClient = undefined;
    await client.close().catch(() => {});
    throw error;
  }
}

/** Database for the web app. One client per server instance, created on first use. */
export async function getAppDb(): Promise<Db> {
  const { uri, dbName } = readConfig();
  store.appMongoClient ??= connect(uri);
  return (await store.appMongoClient).db(dbName);
}
