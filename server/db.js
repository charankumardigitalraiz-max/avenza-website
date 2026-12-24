import { MongoClient } from "mongodb";

let clientPromise = null;

/**
 * Returns whether a MongoDB connection URI is configured.
 */
export function isMongoConfigured() {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim());
}

/**
 * Lazily connects to MongoDB and returns the configured database instance.
 * Returns null when MONGODB_URI is not set.
 */
export async function getDb() {
  if (!isMongoConfigured()) {
    return null;
  }

  if (!clientPromise) {
    const client = new MongoClient(process.env.MONGODB_URI.trim());
    clientPromise = client.connect().catch((err) => {
      clientPromise = null;
      throw err;
    });
  }

  const client = await clientPromise;
  const dbName = (process.env.MONGODB_DB_NAME || "avenza").trim();
  return client.db(dbName);
}

/**
 * Inserts a form submission document into the given MongoDB collection.
 * No-ops gracefully if MONGODB_URI is not configured.
 */
export async function saveFormSubmission(collectionName, document) {
  const db = await getDb();
  if (!db) {
    return null;
  }

  const result = await db.collection(collectionName).insertOne({
    ...document,
    createdAt: new Date(),
  });

  return result;
}
