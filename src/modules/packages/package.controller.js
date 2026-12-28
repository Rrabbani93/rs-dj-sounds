import mongoose from "mongoose";

import {
    createPackage,
    getAllPackages,
    getPackageById
} from "./package.service.js";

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

// Get all active packages
export const getAllPackagesController = async (req, res) => {
    try {

        // Fetch packages from service
        const packages = await getAllPackages();

        // Send successful response
        return res.status(200).json({
            success: true,
            message: "Packages fetched successfully",
            count: packages.length,
            data: packages
        });

    } catch (error) {

        console.error("Get packages error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};


// Get single package by ID
export const getPackageByIdController = async (req, res) => {
    try {

        // Extract ID from URL
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid package ID"
            });
        }

        // Fetch package from database
        const selectedPackage = await getPackageById(id);

        // Check whether package exists
        if (!selectedPackage) {
            return res.status(404).json({
                success: false,
                message: "Package not found"
            });
        }

        // Send package details
        return res.status(200).json({
            success: true,
            message: "Package fetched successfully",
            data: selectedPackage
        });

    } catch (error) {

        console.error("Get package error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};