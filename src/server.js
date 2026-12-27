import "dotenv/config";

import app from "./app.js";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 5000;

// Start application
const startServer = async () => {
    try {

        // Step 1: Connect database
        await connectDB();

        // Step 2: Start HTTP server
        const server = app.listen(PORT, () => {
            console.log(
                `Server running on http://localhost:${PORT}`
            );
        });

        // Handle HTTP server errors
        server.on("error", (error) => {
            console.error("Server error:", error.message);
            process.exit(1);
        });

    } catch (error) {

        // Handle startup failures
        console.error("Startup failed:", error.message);

        process.exit(1);
    }
};

// Execute startup function
startServer();