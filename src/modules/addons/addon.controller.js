import {
    createAddon,
    getAllAddons,
    getAddonById,
    updateAddon,
    setAddonStatus,
    getAdminAddons
} from "./addon.service.js";

import asyncHandler from "../../utils/asyncHandler.js";
import AppError from "../../utils/AppError.js";

// Create add-on
export const createAddonController = asyncHandler(
    async (req, res) => {

        const addon = await createAddon(
            req.validated.body
        );

        return res.status(201).json({
            success: true,
            message: "Add-on created successfully",
            data: addon
        });
    }
);

// Get active add-ons
export const getAllAddonsController = asyncHandler(
    async (req, res) => {

        const addons = await getAllAddons();

        return res.status(200).json({
            success: true,
            count: addons.length,
            data: addons
        });
    }
);

// Get single add-on
export const getAddonByIdController = asyncHandler(
    async (req, res) => {

        const { id } = req.validated.params;

        const addon = await getAddonById(id);

        if (!addon) {
            throw new AppError("Add-on not found", 404);
        }

        return res.status(200).json({
            success: true,
            data: addon
        });
    }
);

// Update add-on
export const updateAddonController = asyncHandler(
    async (req, res) => {

        const { id } = req.validated.params;

        const addon = await updateAddon(
            id,
            req.validated.body
        );

        if (!addon) {
            throw new AppError("Add-on not found", 404);
        }

        return res.status(200).json({
            success: true,
            message: "Add-on updated successfully",
            data: addon
        });
    }
);

// Reusable status controller
const changeAddonStatus = (isActive) => asyncHandler(
    async (req, res) => {

        const { id } = req.validated.params;

        const addon = await setAddonStatus(id, isActive);

        if (!addon) {
            throw new AppError("Add-on not found", 404);
        }

        return res.status(200).json({
            success: true,
            message: isActive
                ? "Add-on activated successfully"
                : "Add-on deactivated successfully",
            data: addon
        });
    }
);

// Activate and deactivate
export const deactivateAddonController =
    changeAddonStatus(false);

export const activateAddonController =
    changeAddonStatus(true);

// Admin listing
export const getAdminAddonsController = asyncHandler(
    async (req, res) => {

        const addons = await getAdminAddons();

        return res.status(200).json({
            success: true,
            count: addons.length,
            data: addons
        });
    }
); 