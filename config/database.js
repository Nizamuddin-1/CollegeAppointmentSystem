import mongoose from 'mongoose'
import dotenv from 'dotenv'
dotenv.config();
export const db = ()=>{
    mongoose.connect(process.env.DATABASE_URL)
    .then(()=>{
        console.log("Database connected successfully")

    })
    .catch(()=>{
        console.log("Something went wrong while connecting to database");
    })
}
 