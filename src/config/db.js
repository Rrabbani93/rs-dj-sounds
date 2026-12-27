import mongoose from "mongoose";

// Establish MongoDB connection
const connectDB = async () => {

    // Check whether MongoDB URI exists
    if (!process.env.MONGODB_URI) {
        throw new Error("MONGODB_URI is not defined");
    }

    // Connect to MongoDB
    const connection = await mongoose.connect(
        process.env.MONGODB_URI,
        {
            serverSelectionTimeoutMS: 5000
        }
    );

    // Log connected database
    console.log(
        `MongoDB connected: ${connection.connection.name}`
    );
};

export default connectDB;