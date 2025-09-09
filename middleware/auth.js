import express from "express";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'

export const auth = async(req,res,next)=>{
    try{
         const token = req.header('Authorization').replace('Bearer ', '');
         if(!token){
            return res.status(404).json({
                message:"Token not found"
            })
         }
         try{
            const decode = jwt.verify(token,process.env.JWT_SECRET);
            req.user = decode;
            next();
         }catch(err){
            res.status(404).json({
                message:"InValid Token"
            })
         }
    }catch(err){
        res.status(500).json({
            message:"Something went wrong while Authentication"
        });
    }
}
 