import jwt from "jsonwebtoken"

export const checkLogin= async(req,res,next)=>{
    try {
        const token = req.headers.authorization.split(' ')[1]
        if(!token){
             res.status(400).json({success:false,message:"please login frist"})
        }
        const decoded = await jwt.verify(token,process.env.JTW_SECRET)
        const {_id,email} = decoded
        req._id=_id;
        req.email= email
        next()
    } catch (error) {
        res.status(400).json({success:false,message:"please login frist"})
        next(error)
    }
}