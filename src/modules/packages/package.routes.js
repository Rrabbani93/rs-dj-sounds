import express from "express";

import {
    createPackageController
} from "./package.controller.js";

// Create router
const router = express.Router();

// Create a new package
router.post("/", createPackageController);

export default router;