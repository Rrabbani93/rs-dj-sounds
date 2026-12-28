import Package from "./package.model.js";

// Create a new DJ package
export const createPackage = async (packageData) => {

    // Extract allowed fields
    const {
        name,
        description,
        price,
        durationHours,
        features
    } = packageData;

    // Create and save package in MongoDB
    const newPackage = await Package.create({
        name,
        description,
        price,
        durationHours,
        features
    });

    // Return saved document
    return newPackage;
};