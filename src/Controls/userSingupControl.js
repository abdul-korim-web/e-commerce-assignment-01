import { validationResult } from "express-validator";
import { User } from "./../Models/userSchema.js";
import bcrypt from "bcrypt"

export const userSingupControl = async (req, res, next) => {
  try {
    const infoValidationResult = validationResult(req);
    if (!infoValidationResult.isEmpty()) {
      return res
        .status(400)
        .json({ success: false, message: infoValidationResult?.errors[0].msg });
    }
    const { username, email, password } = req.body;
    const exitUser =await User.findOne({ email:email });
    if (exitUser) {
      return res
        .status(400)
        .json({ success: false, message: "email is already exist" });
    }
    const hashPassword = await bcrypt.hash(password,10)
    const newUser = await User.create({ username, email, password:hashPassword });
    console.log(newUser);
    res.status(200).json({ success: true, message: "user Singup Successfull" });
  } catch (error) {
    next(error);
  }
};
