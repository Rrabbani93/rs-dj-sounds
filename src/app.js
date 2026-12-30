import express from "express";

import packageRoutes from "./modules/packages/package.routes.js";

import errorHandler from "./middlewares/errorHandler.js";

import AppError from "./utils/AppError.js";
import addonRoutes from "./modules/addons/addon.routes.js";

const app = express();

// Parse incoming JSON
app.use(express.json({ limit: "100kb" }));

// Health check
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "RS DJ Sounds API is running"
    });
});

// API routes
app.use("/api/packages", packageRoutes);


app.use("/api/addons", addonRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    next(new AppError("Route not found", 404));
});

// Global error handler
app.use(errorHandler);

export default app;wrtj-uisjb   