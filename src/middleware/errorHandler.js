import AppError from "../utils/AppError.js";

const errorHandler = (err, req, res, next) => {

    // Delegate if response already started
    if (res.headersSent) {
        return next(err);
    }

    // Custom application errors
    if (err instanceof AppError) {
        return res.status(err.statusCode).json({
            success: false,
            message: err.message
        });
    }

    // MongoDB duplicate key error
    if (err.code === 11000) {
        return res.status(409).json({
            success: false,
            message: "A record with this value already exists"
        });
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: Object.values(err.errors).map(
                (error) => error.message
            )
        });
    }

    // Mongoose casting error
    if (err.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid data format"
        });
    }

    // Invalid JSON body
    if (err.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format"
        });
    }

    // Request body too large
    if (err.type === "entity.too.large") {
        return res.status(413).json({
            success: false,
            message: "Request body too large"
        });
    }

    // Unexpected errors
    console.error(err);

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

export default errorHandler;