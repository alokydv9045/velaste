import 'dotenv/config';
import mongoose from 'mongoose';

async function testConnection() {
    const uri = "mongodb+srv://alokyadav83956:Ecom123@cluster0.z4yaktw.mongodb.net/";
    console.log("Testing connection to:", uri.replace(/:([^@]+)@/, ":***@"));
    try {
        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 15000,
        });
        console.log("✅ Connection SUCCESSFUL");
        await mongoose.disconnect();
        process.exit(0);
    } catch (err: any) {
        console.error("❌ Connection FAILED");
        console.error("Error Name:", err.name);
        console.error("Error Message:", err.message);
        process.exit(1);
    }
}

testConnection();
