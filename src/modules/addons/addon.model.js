import mongoose from "mongoose";

const addonSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            required: true,
            trim: true,
            maxlength: 500
        },

        price: {
            type: Number,
            required: true,
            min: 0,
            validate: {
                validator: Number.isSafeInteger,
                message: "Price must be a whole number"
            }
        },

        category: {
            type: String,
            required: true,
            enum: [
                "sound",
                "lighting",
                "effects",
                "display",
                "other"
            ]
        },

        maxQuantity: {
            type: Number,
            required: true,
            min: 1,
            validate: {
                validator: Number.isSafeInteger,
                message: "Quantity must be a whole number"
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

// Prevent duplicate add-on names
addonSchema.index(
    { name: 1 },
    {
        unique: true,
        collation: {
            locale: "en",
            strength: 2
        }
    }
);

const Addon = mongoose.model("Addon", addonSchema);

export default Addon;