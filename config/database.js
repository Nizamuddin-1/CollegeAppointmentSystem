import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config();
export const db = async()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
         

    })
    .catch(()=>{
        
    })
}
 