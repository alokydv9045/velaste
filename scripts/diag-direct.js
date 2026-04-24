const { MongoClient } = require('mongodb');

async function main() {
    // Direct shard connection string constructed from previous nslookup/TX results
    const uri = "mongodb://alokyadav83956:Ecom123@ac-focckpt-shard-00-00.z4yaktw.mongodb.net:27017,ac-focckpt-shard-00-01.z4yaktw.mongodb.net:27017,ac-focckpt-shard-00-02.z4yaktw.mongodb.net:27017/?ssl=true&replicaSet=atlas-y7en8n-shard-0&authSource=admin&retryWrites=true&w=majority";
    console.log("Connecting directly to shards:", uri.replace(/:([^@]+)@/, ":***@"));

    const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 5000,
    });

    try {
        await client.connect();
        console.log("✅ MongoClient direct connection SUCCESSFUL");
        const db = client.db('bellamoda');
        const collections = await db.listCollections().toArray();
        console.log("Collections in 'bellamoda':", collections.map(c => c.name));
        await client.close();
        process.exit(0);
    } catch (err) {
        console.error("❌ MongoClient direct connection FAILED");
        console.error(err);
        process.exit(1);
    }
}

main();
