import bcrypt from "bcrypt"
import { User } from "../Models/userSchema.js"


export const userUpdateControl = async(req,res,next)=>{

    try {
         
        const {username,email,password}= req.body
        const updateData= {}
        if(password){
            const hashPasword = await bcrypt.hash(password,10)
            updateData.password=  hashPasword
        }
        if(username){
            updateData.username=username
        }
        if(email){
            updateData.email= email
        }
        const updateUser =await User.updateOne({_id:req._id},{$set:updateData})
        if (!updateUser) {
            return res.status(400).json({success:false,message:`user update fail`})
            
        }
        res.status(200).json({success:true,message:"user update success"})
    } catch (error) {
        next(error)
    }
}