import mongoose from "mongoose"

export const databaseConfig=async()=>{
    try {
        const database =await mongoose.connect(process.env.MONGODB_URL)
        console.log(`database connect successful`);
    } catch (error) {
        console.log(`database connect fail`);
        console.log(error?.message|| error);
    }
}