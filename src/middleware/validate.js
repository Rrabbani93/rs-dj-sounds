const validate = (schema, source = "body") => {

    return (req, res, next) => {

        // Validate incoming data
        const result = schema.safeParse(req[source]);

        // Handle validation failure
        if (!result.success) {

            const errors = result.error.issues.map(
                (issue) => ({
                    field: issue.path.join("."),
                    message: issue.message
                })
            );

            return res.status(400).json({
                success: false,
                message: "Validation failed",
                errors
            });
        }

        // Store validated data
        req.validated = req.validated || {};

        req.validated[source] = result.data;

        // Continue to next middleware
        next();
    };
};

export default validate;