import mongoose from "mongoose";
import ENV from "./env.js";

export async function connectDB(): Promise<void | never> {
    try {
        await mongoose.connect(ENV.MONGO_URI)
        console.log("Connected to the database successfully");
        
    } catch (error) {
        console.log("Failed to connect to the database", error);
        process.exit(1)
    }
}