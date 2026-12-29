import { setupDatabase } from "../db/setup.ts";
import { run } from "./run.ts";

await run(async (db) => {
  const report = await setupDatabase(db);
  console.log(`ฐานข้อมูล ${db.databaseName}`);
  console.log(`สร้างใหม่ ${report.created.length} คอลเลกชัน, ปรับกฎ ${report.updated.length} คอลเลกชัน`);
  if (report.unknownIndexes.length) console.log(`ดัชนีที่ไม่อยู่ในโค้ด: ${report.unknownIndexes.join(", ")}`);
});
