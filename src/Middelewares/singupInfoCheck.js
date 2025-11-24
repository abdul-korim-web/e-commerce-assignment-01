import { body } from "express-validator";

export const singupInfoCheck = [
  body("username")
    .trim()
    .notEmpty()
    .withMessage("username is required!")
    .isString()
    .withMessage("valid username is required ")
    .isLength({ min: 3, max: 15 })
    .withMessage("username must be a 3-15 character "),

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
