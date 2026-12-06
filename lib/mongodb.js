import { MongoClient } from "mongodb";

export async function getWishes() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI environment variable eka set karala naha");
  }
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  const client = await global._mongoClientPromise;
  return client.db(process.env.MONGODB_DB || "christmas_wish").collection("wishes");
}
