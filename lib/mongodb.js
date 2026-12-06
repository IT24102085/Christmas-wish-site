import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error("MONGODB_URI environment variable eka set karala naha");
}

let clientPromise;

// Dev wala hot-reload ekedi connection godak hadenna epa kiyala global ekak use karanawa
if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = new MongoClient(uri).connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  clientPromise = new MongoClient(uri).connect();
}

export async function getWishes() {
  const client = await clientPromise;
  return client.db(process.env.MONGODB_DB || "christmas_wish").collection("wishes");
}
