import { MongoClient, type MongoClientOptions } from "mongodb";

export function readConfig(env: Record<string, string | undefined> = process.env): { uri: string; dbName: string } {
  const uri = env.MONGODB_URI?.trim();
  const dbName = env.MONGODB_DB?.trim();
  if (!uri) throw new Error("ยังไม่ได้ใส่ MONGODB_URI ใน .env.local");
  if (uri.includes("<")) throw new Error("MONGODB_URI ยังมี <db_password> อยู่ ให้แทนด้วยรหัสผ่านจริงและเอาเครื่องหมาย < > ออก");
  if (!dbName) throw new Error("ยังไม่ได้ใส่ MONGODB_DB ใน .env.local");
  return { uri, dbName };
}

export const createClient = (uri: string, options: MongoClientOptions = {}): MongoClient =>
  new MongoClient(uri, {
    retryWrites: true, writeConcern: { w: "majority" }, serverSelectionTimeoutMS: 15_000, ...options,
  });
