// dependencies 
import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { userRoute } from "./src/Routes/userRoute.js"
import { databaseConfig } from "./src/config/db.js"
import { productRouter } from "./src/Routes/productRoute.js"


//  app init 
const app = express()
// middeleware 
app.use(express.json())
dotenv.config()
// database config 
databaseConfig()
//  routes 
app.use(`/user`,userRoute)
app.use(`/product`,productRouter)



//  error handeling 
app.use((err,req,res,next)=>{
    console.log(err?.message || err);
    res.status(400).json({success:false,message:err?.message|| "server error"})
    next(err?.message|| "server error ")
})

// app listen
const port = process.env.PORT ||5000 
app.listen(port , ()=>{
    console.log(`server running on http://localhost:${port} `);
})