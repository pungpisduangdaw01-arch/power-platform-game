import { attachDatabasePool } from "@vercel/functions";
import type { Db, MongoClient } from "mongodb";
import { createClient, readConfig } from "./client.ts";

// Kept on globalThis so hot reload in `next dev` reuses the pool instead of opening a new one.
const store = globalThis as typeof globalThis & { appMongoClient?: MongoClient };

/** Database for the web app. One client per server instance, created on first use. */
export function getAppDb(): Db {
  const { uri, dbName } = readConfig();
  if (!store.appMongoClient) {
    // The Free cluster allows 500 connections in total, shared by every instance.
    store.appMongoClient = createClient(uri, { maxPoolSize: 10, maxIdleTimeMS: 5_000, serverSelectionTimeoutMS: 5_000 });
    attachDatabasePool(store.appMongoClient);
  }
  return store.appMongoClient.db(dbName);
}
