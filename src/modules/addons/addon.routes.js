import express from "express";

import {
    createAddonController,
    getAllAddonsController,
    getAddonByIdController,
    updateAddonController,
    deactivateAddonController,
    activateAddonController,
    getAdminAddonsController
} from "./addon.controller.js";

import {
    createAddonSchema,
    updateAddonSchema,
    addonIdSchema
} from "./addon.validation.js";

import validate from "../../middlewares/validate.js";

const router = express.Router();

// Get active add-ons
router.get("/", getAllAddonsController);

// Admin listing
router.get("/admin", getAdminAddonsController);

// Get single add-on
router.get(
    "/:id",
    validate(addonIdSchema, "params"),
    getAddonByIdController
);

// Create add-on
router.post(
    "/",
    validate(createAddonSchema),
    createAddonController
);

// Update add-on
router.patch(
    "/:id",
    validate(addonIdSchema, "params"),
    validate(updateAddonSchema),
    updateAddonController
);

// Deactivate add-on
router.delete(
    "/:id",
    validate(addonIdSchema, "params"),
    deactivateAddonController
);

// Activate add-on
router.patch(
    "/:id/activate",
    validate(addonIdSchema, "params"),
    activateAddonController
);

export default router;