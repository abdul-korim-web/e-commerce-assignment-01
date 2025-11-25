import { validationResult } from "express-validator";
import { Product } from "../../Models/productSchema.js";

export const createProduct = async (req, res, next) => {
  try {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      return res
        .status(400)
        .json({
          success: false,
          message: result?.errors[1].msg || "upknown error ",
        });
    }

    const {productName,price,category,inStock} =req.body
    const createProduct = await Product.create({productName,price,category,inStock,createdBy:req._id})
    res.status(200).json({success:true,message:"product create successful"})
    const {} = req.body;
  } catch (error) {
    next(error);
  }
};
