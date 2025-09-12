import mongoose from "mongoose";
import Student from "../models/Student.js";
import jwt from "jsonwebtoken";
import dotenv from 'dotenv'
import Professor from "../models/Professor.js";
import Availability from "../models/Availability.js";
import Appointment from "../models/Appointment.js";
import bcrypt from 'bcrypt'


export const studentRegister = async(req,res)=>{
    try{
         const {name,email,password} = req.body;
         if([name,email,password].some((field)=>field?.trim()=="")){
            return res.status(404).json({ message: "All fields are required" });
         }
         const existAlready = await Student.findOne({email});
         if(existAlready){
            return res.status(404).json({ message: "Professor already registered" });
         }
          let hashPassword;
             try{
                 hashPassword = await bcrypt.hash(password,10);
             }catch(err){
               return res.status(404).json({
                 message:"Something went wrong while hashing password"
               })
             }
         const newStudent = await Student.create({
            name,
            email,
            password:hashPassword
         });
         res.status(200).json({
            data:newStudent,
            message:"Student Register Successfully"
         });
    }catch(err){
       return res.status(500).json({ message: "Error during registration" });
    }
}

export const studentLogin = async(req,res)=>{
    try{
         const {email,password} = req.body;
         if([email,password].some((field)=>field?.trim()=="")){
            return res.status(404).json({ message: "All fields are required" });
         }
         const student = await Student.findOne({email});
         if(!student){
              return res.status(404).json({
                message:"InValid Email"
             })
         }
         try{
            if(!await bcrypt.compare(password,student.password)){
                        return res.status(404).json({
                            message:"InValid Password"
                        })
            }
         }catch(err){
            return res.status(500).json({
                message:"Something went wrong while comparing password"
            })
         }
         const payload ={
            _id:student._id,
            name:student.name,
            email:student.email
         };
         const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'2h'});
         res.status(200).json({
            Data:student,
            token:token,
            message:"Student Login Successfully"
         });
    }catch(err){
        return res.status(500).json({ message: "Error during Login" });
    }
}


export const allProfessor = async(req,res)=>{
    try{
        const professor = await Professor.find({});
        res.status(200).json({
            allData:professor,
            message:"All Professor Data"
        });
    }catch(err){
       return res.status(500).json({
         message:"Something went wrong while fetching all professor"
       });
    }
}

export const allAvailableSlots = async(req,res)=>{
    try{
          const {professorId } = req.params;
          const professor = await Professor.findById(professorId).populate({
              path: "availableSlots",       // field in Professor schema
              match: { isBooked: false },   // only slots where isBooked = false
          });
          if (!professor) {
               return res.status(404).json({
                 message:"Professor not found"
               });
          }

          return res.status(200).json({
            Data:professor.availableSlots,
            message:"Available Slots of Professor"
          });
    }catch(err){
        return res.status(500).json({ message: "Error during AllAvailableSlots" });
    }
}

export const bookSlot = async(req,res)=>{
    try{
        const {professorId,slotId} = req.params;
          if (
             !mongoose.isValidObjectId(professorId) ||
             !mongoose.isValidObjectId(slotId)){
                return res.status(400).json({
                    message:"Invalid professor or slot ID"
                })
             }
          const availabeSlots = await Availability.findById(slotId);
          if(!availabeSlots){
            return res.status(400).json({
                message:"No such slot exists"
            })
          }
          if(availabeSlots.isBooked){
              return res.status(400).json({
                message:"slot exists is Already Booked"
            })
          }
          availabeSlots.isBooked = true;
          await availabeSlots.save();
          const appointment = await Appointment.create({
            student:req.user._id,
             professor: professorId,
            availability:availabeSlots._id
          });
          await Student.findByIdAndUpdate(req.user._id,{$push:{appointedSlots:appointment._id}},{new:true});
          await Professor.findByIdAndUpdate(professorId,{$push:{appointments:appointment._id}});
          return res.status(200).json({
            message:"Slot Booked Successfully"
          });

    }catch(err){
         return res.status(500).json({ message: "Error during Booking Slots" });
    }
}

export const myBookSlots = async(req,res)=>{
    try{
        const mySlots = await Student.findById(req.user._id).populate('appointedSlots');
        return res.status(200).json({
            MySlots:mySlots,
            message:"MyBookedSlots are Fetched successfully"
        })
    }catch(err){
         return res.status(500).json({
            message:"Something went wrong while MyBookSlots"
         })
    }
}



 