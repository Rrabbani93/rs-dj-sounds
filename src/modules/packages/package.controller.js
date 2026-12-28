import mongoose from "mongoose";
import {
    createPackage,
    getAllPackages,
    getPackageById,
    updatePackage,
    setPackageStatus,
    getAdminPackages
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
        if (error.code === 11000) {
    return res.status(409).json({
        success: false,
        message: "Package name already exists"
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

export const updatePackageController = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate ID
        if (!mongoose.isObjectIdOrHexString(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid package ID"
            });
        }

        // Allowed fields for updating
        const allowedFields = [
            "name",
            "description",
            "price",
            "durationHours",
            "features"
        ];

        // Validate request body
        if (
            !req.body ||
            typeof req.body !== "object" ||
            Array.isArray(req.body)
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid request body"
            });
        }

        const fields = Object.keys(req.body);

        if (
            fields.length === 0 ||
            !fields.every(field => allowedFields.includes(field))
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid update fields"
            });
        }

        const updatedPackage = await updatePackage(id, req.body);

        if (!updatedPackage) {
            return res.status(404).json({
                success: false,
                message: "Package not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Package updated successfully",
            data: updatedPackage
        });

    } catch (error) {
        if (
            error.name === "ValidationError" ||
            error.name === "CastError"
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid package data"
            });
        }
        if (error.code === 11000) {
    return res.status(409).json({
        success: false,
        message: "Package name already exists"
    });
}

        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

// Reusable status controller
const changePackageStatus = (isActive) => {

    return async (req, res) => {
        try {
            const { id } = req.params;

            if (!mongoose.isObjectIdOrHexString(id)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid package ID"
                });
            }

            const result = await setPackageStatus(id, isActive);

            if (!result) {
                return res.status(404).json({
                    success: false,
                    message: "Package not found"
                });
            }

            return res.status(200).json({
                success: true,
                message: isActive
                    ? "Package activated successfully"
                    : "Package deactivated successfully",
                data: result
            });

        } catch (error) {
            console.error(error);

            return res.status(500).json({
                success: false,
                message: "Internal server error"
            });
        }
    };
};

// Deactivate package
export const deactivatePackageController =
    changePackageStatus(false);

// Reactivate package
export const activatePackageController =
    changePackageStatus(true);

export const getAdminPackagesController = async (req, res) => {
    try {

        const packages = await getAdminPackages();

        return res.status(200).json({
            success: true,
            message: "All packages fetched successfully",
            count: packages.length,
            data: packages
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};    
