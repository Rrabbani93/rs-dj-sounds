import express from "express";

// Import routes
import packageRoutes from "./modules/packages/package.routes.js";

// Create Express application
const app = express();

// Parse incoming JSON
app.use(express.json());

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "RS DJ Sounds API is running"
    });
});

// Package routes
app.use("/api/packages", packageRoutes);

export default app;