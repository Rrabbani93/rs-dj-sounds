import {
    createPackage,
    getAllPackages,
    getPackageById,
    updatePackage,
    setPackageStatus,
    getAdminPackages
} from "./package.service.js";

import asyncHandler from "../../utils/asyncHandler.js";
import AppError from "../../utils/AppError.js";

// Create package
export const createPackageController = asyncHandler(
    async (req, res) => {

        const result = await createPackage(
            req.validated.body
        );

        return res.status(201).json({
            success: true,
            message: "Package created successfully",
            data: result
        });
    }
);

// Get active packages
export const getAllPackagesController = asyncHandler(
    async (req, res) => {

        const packages = await getAllPackages();

        return res.status(200).json({
            success: true,
            count: packages.length,
            data: packages
        });
    }
);

// Get single package
export const getPackageByIdController = asyncHandler(
    async (req, res) => {

        const { id } = req.validated.params;

        const result = await getPackageById(id);

        if (!result) {
            throw new AppError("Package not found", 404);
        }

        return res.status(200).json({
            success: true,
            data: result
        });
    }
);

// Update package
export const updatePackageController = asyncHandler(
    async (req, res) => {

        const { id } = req.validated.params;

        const result = await updatePackage(
            id,
            req.validated.body
        );

        if (!result) {
            throw new AppError("Package not found", 404);
        }

        return res.status(200).json({
            success: true,
            message: "Package updated successfully",
            data: result
        });
    }
);

// Reusable status controller
const changePackageStatus = (isActive) => asyncHandler(
    async (req, res) => {

        const { id } = req.validated.params;

        const result = await setPackageStatus(id, isActive);

        if (!result) {
            throw new AppError("Package not found", 404);
        }

        return res.status(200).json({
            success: true,
            message: isActive
                ? "Package activated successfully"
                : "Package deactivated successfully",
            data: result
        });
    }
);

// Deactivate package
export const deactivatePackageController =
    changePackageStatus(false);

// Activate package
export const activatePackageController =
    changePackageStatus(true);

// Admin listing
export const getAdminPackagesController = asyncHandler(
    async (req, res) => {

        const packages = await getAdminPackages();

        return res.status(200).json({
            success: true,
            count: packages.length,
            data: packages
        });
    }
);