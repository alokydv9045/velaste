const { MongoClient } = require('mongodb');

async function main() {
    const uri = "mongodb+srv://alokyadav83956:Ecom123@cluster0.z4yaktw.mongodb.net/";
    console.log("Connecting to:", uri.replace(/:([^@]+)@/, ":***@"));

    const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 5000,
    });

    try {
        await client.connect();
        console.log("✅ MongoClient connection SUCCESSFUL");
        const admin = client.db('admin').admin();
        const info = await admin.serverStatus();
        console.log("Server version:", info.version);
        await client.close();
        process.exit(0);
    } catch (err) {
        console.error("❌ MongoClient connection FAILED");
        console.error(err);
        process.exit(1);
    }
}

main();
