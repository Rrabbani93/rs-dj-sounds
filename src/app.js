import express from "express";

// Create an Express application
const app = express();

// Parse incoming JSON request bodies
app.use(express.json());

//temporay data for testing
app.post("/test", (req, res) => {

    console.log(req.body);

    res.status(200).json({
        success: true,
        receivedData: req.body
    });

});
// Health check API
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "RS DJ Sounds server is running"
    });
});

// Export the application
export default app;