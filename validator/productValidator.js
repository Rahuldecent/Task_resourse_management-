import { body,validationResult } from "express-validator";

export const createProductValidator = [
    body("name")
        .notEmpty()
        .withMessage("Name is required")
        .isLength({ min: 2 })
        .withMessage("Name must be at least 2 characters"),

    body("price")
        .notEmpty()
        .withMessage("Price is required")
        .isFloat({ gt: 0 })
        .withMessage("Price must be greater than 0"),

    body("category")
        .optional()
        .isString()
        .withMessage("Category must be a string"),

    body("stock")
        .optional()
        .isInt({ min: 0 })
        .withMessage("Stock must be a positive integer"),

    body("isActive")
        .optional()
        .isBoolean()
        .withMessage("isActive must be true or false"),

    (req, res, next) => {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                success: false,
                errors: errors.array(),
            });
        }

        next();
    },
];