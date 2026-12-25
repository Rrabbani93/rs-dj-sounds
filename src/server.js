import express from "express";
import dotenv from "dotenv";

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Read port from environment variables
const PORT = process.env.PORT || 5000;

// Health check API
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "RS DJ Sounds server is running"
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});