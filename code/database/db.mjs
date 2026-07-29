import mongoose from "mongoose";

(await import("node:dns/promises")).setServers(["1.1.1.1", "8.8.8.8"]);

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.ATLAS_URI, {
            dbName: process.env.DB_NAME
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (err) {
        console.error(`MongoDB Connection Error: ${err.message}`);
        throw err;
    }
};

export default connectDB;
export const connection = mongoose.connection;