import { createPackage } from "./package.service.js";

// Handle create package request
export const createPackageController = async (req, res) => {
    try {

        // Validate request body
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid package data is required"
            });
        }

        // Send request data to service
        const newPackage = await createPackage(req.body);

        // Send success response
        return res.status(201).json({
            success: true,
            message: "Package created successfully",
            data: newPackage
        });

    } catch (error) {

        // Handle Mongoose validation errors
        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Invalid package data",
                errors: Object.values(error.errors).map(
                    (err) => err.message
                )
            });
        }

        // Log unexpected errors
        console.error("Create package error:", error);

        // Send generic server error
        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};