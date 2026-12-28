import { z } from "zod";

// Package creation rules
export const createPackageSchema = z.strictObject({

    name: z.string()
        .trim()
        .min(1, "Package name is required")
        .max(100, "Name cannot exceed 100 characters"),

    description: z.string()
        .trim()
        .min(1, "Description is required")
        .max(1000, "Description is too long"),

    price: z.number()
        .int("Price must be a whole number")
        .min(0, "Price cannot be negative"),

    durationHours: z.number()
        .min(1, "Duration must be at least 1 hour")
        .max(24, "Duration cannot exceed 24 hours"),

    features: z.array(
        z.string()
            .trim()
            .min(1, "Feature cannot be empty")
    ).min(1, "At least one feature is required")

});

// Package update rules
export const updatePackageSchema = createPackageSchema
    .partial()
    .refine(
        (data) => Object.keys(data).length > 0,
        {
            message: "At least one field is required"
        }
    );

// MongoDB ID validation
export const packageIdSchema = z.strictObject({

    id: z.string().regex(
        /^[0-9a-fA-F]{24}$/,
        "Invalid package ID"
    )

});