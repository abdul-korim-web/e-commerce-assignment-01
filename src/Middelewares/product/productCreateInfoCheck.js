import { body } from "express-validator";


export const productCreateInfoCheck= [
    body("productName")
    .trim()
    .notEmpty().withMessage("product name is required")
    .isString().withMessage("product name must be a string")
    .isLength({min:3,max:30}).withMessage("product name must be 3-30 character"),
    body("price")
    .isNumeric().withMessage("product price must be a number "),
    body("category")
    .trim()
    .notEmpty().withMessage("product category is required")
    .isString().withMessage("product category must be a string")
    .isLength({min:3,max:40}).withMessage("product category must be 3-30 character"),
]