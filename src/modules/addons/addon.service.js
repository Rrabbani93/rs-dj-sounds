import Addon from "./addon.model.js";

// Create add-on
export const createAddon = async (data) => {

    return Addon.create(data);
};

// Get all active add-ons
export const getAllAddons = async () => {

    return Addon.find({ isActive: true })
        .select("name description price category maxQuantity")
        .sort({ category: 1, price: 1 })
        .lean();
};

// Get single active add-on
export const getAddonById = async (id) => {

    return Addon.findOne({
        _id: id,
        isActive: true
    })
        .select("name description price category maxQuantity")
        .lean();
};

// Update add-on
export const updateAddon = async (id, data) => {

    return Addon.findByIdAndUpdate(
        id,
        { $set: data },
        {
            returnDocument: "after",
            runValidators: true
        }
    );
};

// Activate or deactivate add-on
export const setAddonStatus = async (id, isActive) => {

    return Addon.findByIdAndUpdate(
        id,
        { $set: { isActive } },
        {
            returnDocument: "after",
            runValidators: true
        }
    );
};

// Admin listing
export const getAdminAddons = async () => {

    return Addon.find()
        .sort({ createdAt: -1 })
        .lean();
};