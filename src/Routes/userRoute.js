import express from "express"
import { userSingupControl } from "../Controls/userSingupControl.js"
import { singupInfoCheck } from "../Middelewares/singupInfoCheck.js"
import { loginInfoCheck } from "../Middelewares/loginInfoCheck.js"
import {  userloginControl } from "../Controls/userLoginControl.js"
import { checkLogin } from "../Middelewares/checkLogin.js"
import { userUpdateControl } from "../Controls/userUpdateControl.js"

export const userRoute = express.Router()

// singup user 
userRoute.post(`/singup`,singupInfoCheck,userSingupControl)
userRoute.post(`/login`,loginInfoCheck,userloginControl)
userRoute.put(`/update`,checkLogin,userUpdateControl)