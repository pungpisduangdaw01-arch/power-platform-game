import { createServer } from "node:net";
import { MongoMemoryReplSet } from "mongodb-memory-server";
import { afterAll, expect, test, vi } from "vitest";
import { getAppDb } from "../src/db/app.ts";

const store = globalThis as typeof globalThis & { appMongoClient?: Promise<{ close(): Promise<void> }> };
let server: MongoMemoryReplSet | undefined;

afterAll(async () => {
  await (await store.appMongoClient)?.close();
  await server?.stop();
  vi.unstubAllEnvs();
});

const freePort = () =>
  new Promise<number>((resolve) => {
    const probe = createServer().listen(0, "127.0.0.1", () => {
      const { port } = probe.address() as { port: number };
      probe.close(() => resolve(port));
    });
  });

test("the web app reconnects after the database was unreachable", async () => {
  const port = await freePort();
  vi.stubEnv("MONGODB_URI", `mongodb://127.0.0.1:${port}/?replicaSet=testset`);
  vi.stubEnv("MONGODB_DB", "test");
  await expect(getAppDb()).rejects.toThrow();

  server = await MongoMemoryReplSet.create({
    replSet: { count: 1 }, instanceOpts: [{ port }], binary: { version: "8.0.4" },
  });
  const [first, second] = await Promise.all([getAppDb(), getAppDb()]);
  expect(await first.command({ ping: 1 })).toMatchObject({ ok: 1 });
  expect(first.client).toBe(second.client);
});
