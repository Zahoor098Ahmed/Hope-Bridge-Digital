import { GridFSBucket, MongoClient, type Db } from "mongodb";

const g = globalThis as unknown as { _mongoClient?: Promise<MongoClient> };

export function dbConfigured() {
  return !!process.env.MONGODB_URI;
}

/** One shared connection (also survives dev hot-reloads). */
export async function getDb(): Promise<Db> {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new ApiError(503, "The database is not configured yet. Add MONGODB_URI to .env.local.");
  // never keep a failed attempt: the next request must be able to try again
  g._mongoClient ??= new MongoClient(uri).connect().catch((e) => {
    g._mongoClient = undefined;
    throw e;
  });
  const client = await g._mongoClient;
  const db = client.db(process.env.MONGODB_DB || "hopebridge");
  await ensureIndexes(db);
  return db;
}

let indexed = false;
async function ensureIndexes(db: Db) {
  if (indexed) return;
  indexed = true;
  await Promise.all([
    db.collection("subscribers").createIndex({ email: 1 }, { unique: true }),
    db.collection("orders").createIndex({ paypalOrderId: 1 }),
    db.collection("orders").createIndex({ createdAt: -1 }),
    db.collection("contacts").createIndex({ createdAt: -1 }),
  ]).catch(() => {
    indexed = false;
  });
}

export class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

/** Private storage for product download files (PDF/ZIP), kept apart from public images. */
export const filesBucket = (db: Db) => new GridFSBucket(db, { bucketName: "product_files" });
