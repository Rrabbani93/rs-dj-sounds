import mongoose from "mongoose";

// Define the structure of a DJ package
const packageSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Package name is required"],
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            required: [true, "Description is required"],
            trim: true,
            maxlength: 1000
        },

        price: {
            type: Number,
            required: [true, "Package price is required"],
            min: [0, "Price cannot be negative"],
            validate: {
                validator: Number.isSafeInteger,
                message: "Price must be a whole number"
            }
        },

        durationHours: {
            type: Number,
            required: [true, "Duration is required"],
            min: [1, "Duration must be at least 1 hour"],
            max: [24, "Duration cannot exceed 24 hours"]
        },

        features: {
            type: [
                {
                    type: String,
                    trim: true,
                    required: true
                }
            ],
            validate: {
                validator: (features) => features.length > 0,
                message: "At least one feature is required"
            }
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);
// Prevent duplicate package names
packageSchema.index(
    { name: 1 },
    {
        unique: true,
        collation: {
            locale: "en",
            strength: 2
        }
    }
);

// Create Mongoose model
const Package = mongoose.model("Package", packageSchema);

export default Package;