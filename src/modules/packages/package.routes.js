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

const router = express.Router();

// Customer routes
router.get("/", getAllPackagesController);

// Admin listing
router.get("/admin", getAdminPackagesController);

// Single active package
router.get("/:id", getPackageByIdController);

// Admin management routes
router.post("/", createPackageController);

router.patch("/:id", updatePackageController);

router.delete("/:id", deactivatePackageController);

router.patch("/:id/activate", activatePackageController);

export default router;