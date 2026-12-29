import { checks } from "../db/checks.ts";
import { collections, indexesFor } from "../db/collections.ts";
import { setupDatabase } from "../db/setup.ts";
import { run } from "./run.ts";

/** Runs every check in a throwaway database on the same cluster, then removes that database. */
await run(async (db, client) => {
  const names = new Set((await db.listCollections({}, { nameOnly: true }).toArray()).map((c) => c.name));
  const missing = Object.keys(collections).filter((name) => !names.has(name));
  if (missing.length) throw new Error(`ฐานข้อมูล ${db.databaseName} ยังขาด ${missing.join(", ")} ให้รัน npm run db:setup ก่อน`);
  for (const name of Object.keys(collections)) {
    const found = new Set((await db.collection(name).indexes()).map((i) => i.name));
    const lost = indexesFor(name).filter((i) => !found.has(i.name));
    if (lost.length) throw new Error(`${name} ขาดดัชนี ${lost.map((i) => i.name).join(", ")}`);
  }
  console.log(`ผ่าน  ${db.databaseName} มีคอลเลกชันและดัชนีครบ`);

  const scratch = client.db(`check_${Date.now()}`);
  let failed = 0;
  try {
    await setupDatabase(scratch);
    for (const [title, check] of Object.entries(checks)) {
      try {
        await check(scratch, client);
        console.log(`ผ่าน  ${title}`);
      } catch (error) {
        failed += 1;
        console.log(`ไม่ผ่าน  ${title}: ${error instanceof Error ? error.message : error}`);
      }
    }
  } finally {
    await scratch.dropDatabase();
  }
  if (failed) throw new Error(`มี ${failed} ข้อที่ไม่ผ่าน`);
});
