import express from "express";

import {
    createPackageController,
    getAllPackagesController,
    getPackageByIdController
} from "./package.controller.js";

const router = express.Router();

// Create package
router.post("/", createPackageController);

// Get all active packages
router.get("/", getAllPackagesController);

// Get single active package
router.get("/:id", getPackageByIdController);

export default router;
