import express from "express";

import {
    createPackageController,
    getAllPackagesController,
    getPackageByIdController,
    updatePackageController,
    deactivatePackageController,
    activatePackageController,
    getAdminPackagesController
} from "./package.controller.js";

import {
    createPackageSchema,
    updatePackageSchema,
    packageIdSchema
} from "./package.validation.js";

import validate from "../../middlewares/validate.js";

const router = express.Router();

// Public routes
router.get("/", getAllPackagesController);

// Admin listing
router.get("/admin", getAdminPackagesController);

// Single package
router.get(
    "/:id",
    validate(packageIdSchema, "params"),
    getPackageByIdController
);

// Create package
router.post(
    "/",
    validate(createPackageSchema),
    createPackageController
);

// Update package
router.patch(
    "/:id",
    validate(packageIdSchema, "params"),
    validate(updatePackageSchema),
    updatePackageController
);

// Deactivate package
router.delete(
    "/:id",
    validate(packageIdSchema, "params"),
    deactivatePackageController
);

// Reactivate package
router.patch(
    "/:id/activate",
    validate(packageIdSchema, "params"),
    activatePackageController
);

export default router;