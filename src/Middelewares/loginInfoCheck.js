import { body } from "express-validator";

export const loginInfoCheck = [
  body("email").isEmail().withMessage("valid email is required"),
  body("password")
    .trim()
    .notEmpty()
    .withMessage("password is required")
    .isString()
    .withMessage("valid password is required")
    .isLength({ min: 8, max: 25 })
    .withMessage("password must be a 8-25 character "),
];
