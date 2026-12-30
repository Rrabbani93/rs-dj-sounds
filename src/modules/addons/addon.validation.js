import { z } from "zod";

// Create add-on validation
export const createAddonSchema = z.strictObject({

    name: z.string()
        .trim()
        .min(1, "Add-on name is required")
        .max(100),

    description: z.string()
        .trim()
        .min(1, "Description is required")
        .max(500),

    price: z.number()
        .int()
        .min(0, "Price cannot be negative"),

    category: z.enum([
        "sound",
        "lighting",
        "effects",
        "display",
        "other"
    ]),

    maxQuantity: z.number()
        .int()
        .min(1, "Minimum quantity must be 1")
});

// Update add-on validation
export const updateAddonSchema = createAddonSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "At least one field is required"
        }
    );

// MongoDB ID validation
export const addonIdSchema = z.strictObject({

    id: z.string().regex(
        /^[0-9a-fA-F]{24}$/,
        "Invalid add-on ID"
    )
});
