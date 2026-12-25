// Load environment variables
import "dotenv/config";

import app from "./app.js";

// Get server port
const PORT = Number(process.env.PORT || 5000);

// Start HTTP server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Environment: ${process.env.NODE_ENV}`);
});