import { validationResult } from "express-validator";
import { User } from "../Models/userSchema.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

export const userloginControl = async (req, res, next) => {
  try {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      res.status(400).json({ success: false, message: result?.error[0].msg });
    }
    const { email, password } = req.body;
    const validEmail = await User.findOne({ email: email });
    if (!validEmail) {
      return res
        .status(400)
        .json({ success: false, message: "authorization fail" });
    }
    const validPassword = await bcrypt.compare(password, validEmail.password);
    if (!validPassword) {
      return res
        .status(400)
        .json({ success: false, message: "authorization fail" });
    }
    const token = await jwt.sign({_id:validEmail._id,email:validEmail.email},process.env.JTW_SECRET,{expiresIn:`1d`})
    res.status(200).json({success:false,message:"login success",token})
  } catch (error) {
    next();
  }
};
