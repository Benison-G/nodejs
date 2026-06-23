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

    return "done";
  } finally {
    await client.close();
  }
}

main()
  .then(() => console.log("Successfully invoked main"))
  .catch(err => console.error(err));
