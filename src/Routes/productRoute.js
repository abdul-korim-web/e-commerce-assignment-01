import express from "express"
import { createProduct } from "../Controls/product/createProduct.js"
import { checkLogin } from "../Middelewares/checkLogin.js"
import { productCreateInfoCheck } from "../Middelewares/product/productCreateInfoCheck.js"

export const productRouter= express.Router()


productRouter.post('/create',checkLogin,productCreateInfoCheck,createProduct)