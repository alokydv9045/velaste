const { MongoClient } = require('mongodb');

async function main() {
    // Use only one shard for testing to simplify
    const uri = "mongodb://alokyadav83956:Ecom123@ac-focckpt-shard-00-01.z4yaktw.mongodb.net:27017/bellamoda?authSource=admin&ssl=true";
    console.log("Connecting to single shard:", uri.replace(/:([^@]+)@/, ":***@"));

    const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 5000,
        connectTimeoutMS: 5000,
    });

    try {
        await client.connect();
        console.log("✅ SUCCESS");
        await client.close();
        process.exit(0);
    } catch (err) {
        console.error("❌ FAILED");
        console.error(err);
        process.exit(1);
    }
}

main();
