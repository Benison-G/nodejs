const { MongoClient } = require('mongodb');

const url = "mongodb+srv://sachinlg60_db_user:U9tMaxJVO3SsjSNB@namastheben.m4j8fbh.mongodb.net/?appName=namastheben";

const client = new MongoClient(url);

const dbName = "HelloWorld";

async function main() {
  try {
    await client.connect();
    console.log("Connected to the server successfully");

    const db = client.db(dbName);
    const collection = db.collection("User");

    const data = {
      name: "rahul",
      place: "naikal"
    }

    const insertResult = await collection.insertOne(data);

    console.log("Inserted results", insertResult);

    const result = await collection.find({}).toArray();

    console.log("Collection data", result);

    return "done";
  } finally {
    await client.close();
  }
}

main()
  .then(() => console.log("Successfully invoked main"))
  .catch(err => console.error(err));
