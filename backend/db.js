const { MongoClient } = require("mongodb");
require("dotenv").config();

let db;

async function connectToDb() {
  const client = new MongoClient(process.env.MONGO_URL);
  await client.connect();
  db = client.db();
  console.log("MongoDB connected");
}

function getDb() {
  return db;
}

module.exports = { connectToDb, getDb };
