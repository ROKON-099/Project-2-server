
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
let db;

export const connectDB = async () => {
  await client.connect();
  db = client.db("vehicleDB");
  console.log("✅ MongoDB Connected");
};

export const getDB = () => {
  if (!db) throw new Error("Database not initialized");
  return db;
};
