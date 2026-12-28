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

// Get all active packages
export const getAllPackages = async () => {

    const packages = await Package.find({
        isActive: true
    })
        .select("name description price durationHours features")
        .sort({ price: 1 })
        .lean();

    return packages;
};

// Get a single active package
export const getPackageById = async (id) => {

    const selectedPackage = await Package.findOne({
        _id: id,
        isActive: true
    })
        .select("name description price durationHours features")
        .lean();

    return selectedPackage;
};