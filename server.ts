import { MongoClient } from "mongodb";

async function run() {
  const uri = "mongodb://localhost:27017";
  const client = new MongoClient(uri);

  try {
    await client.connect();
    const db = client.db("testdb");
    const users = db.collection("users");

    await users.insertOne({ name: "Onyeka", age: 40 });
    const result = await users.findOne({ name: "Onyeka" });

    console.log(result);
  } finally {
    await client.close();
  }
}

run();

