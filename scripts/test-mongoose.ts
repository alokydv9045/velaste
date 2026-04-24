import 'dotenv/config';
import mongoose from 'mongoose';

async function testMongoose() {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        console.error("MONGODB_URI not found in .env");
        process.exit(1);
    }

    console.log("Testing Mongoose connection to:", uri.replace(/:([^@]+)@/, ":***@"));

    const options = {
        serverSelectionTimeoutMS: 15000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 15000,
        heartbeatFrequencyMS: 10000,
        maxPoolSize: 10,
        minPoolSize: 1,
        maxIdleTimeMS: 30000,
        retryWrites: true,
        retryReads: true,
        w: 'majority' as const,
        bufferCommands: true,
        authSource: 'admin',
    };

    try {
        await mongoose.connect(uri, options);
        console.log("✅ Mongoose connection SUCCESSFUL");
        console.log("State:", mongoose.connection.readyState);
        await mongoose.disconnect();
        process.exit(0);
    } catch (err: any) {
        console.error("❌ Mongoose connection FAILED");
        console.error(err);
        process.exit(1);
    }
}

testMongoose();
