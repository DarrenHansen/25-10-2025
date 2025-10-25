import mongoose from "mongoose";

const database = async () => {
    try {
        console.log("Connecting to the database...");

        const response = await mongoose.connect("");

        console.log("Database connected:");
        
    } catch (error) {
        console.log(error);
        process.exit(1);
    }
};