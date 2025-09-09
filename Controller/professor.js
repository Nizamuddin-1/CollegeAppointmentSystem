import Professor from '../models/Professor.js';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv'
import Availability from '../models/Availability.js';
import Appointment from '../models/Appointment.js';
dotenv.config();
export const professorRegister = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if ([name, email, password].some((field) => field?.trim() == "")) {
      return res.status(404).json({ message: "All fields are required" });
    }

    const existAlready = await Professor.findOne({ email });
    if (existAlready) {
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
     
     
    const response = await Professor.create({
      name,
      email,
      password: hashPassword,
    });

    res.status(200).json({
      success: true,
      data: response,
      message: "Professor registered successfully"
    });
  } catch (err) {
    return res.status(500).json({ message: "Error during registration" });
  }
};
export const professorLogin = async(req,res)=>{
    try{
        const {email,password} = req.body;
        if(!email || !password){
            return res.status(404).json({
                message:"All fields are Required"
            })
        }
        const professor = await Professor.findOne({email});
        if(!professor){
            return res.status(404).json({
                message:"InValid Email"
            })
        }
          try{
            const isMatch = await bcrypt.compare(password, professor.password);

              if (!isMatch) {
                  return res.status(401).json({
                      message: "Invalid Password"
                  });
              }
         }catch(err){
            return res.status(500).json({
                message:"Something went wrong while comparing password"
            })
         }
               

              // if password is correct, continue login process
             

        const payload = {
            name:professor.name,
            email:professor.email,
            _id:professor._id
        };
        const token = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:'2h'});
        res.status(200).json({
            Data:professor,
            Token:token,
            message:"Professor Login Successfully"
        });
    }catch(err){
      return res.status(500).json({
        message: "Error during Login" 
      })
    }
}
export const addAvailableSlots = async(req,res)=>{
    try{
      const {date,startTime,endTime} = req.body;
      if(!date || !startTime || !endTime){
        return res.status(404).json({
            message:"All fields are Required"
        })
      }
      const isSlotExisted = await Availability.findOne({
        professor:req.user._id,
        date,
        startTime,
        endTime
      })
      if(isSlotExisted){
        return res.status(404).json({
            message:"Slot already exists with the entered date and time"
        })
      }
      const slots = await Availability.create({
        professor:req.user._id,
        date,
        startTime,
        endTime
      });
      const professor = await Professor.findByIdAndUpdate(
          req.user._id,
         { $push: { availableSlots: slots._id } },
         { new: true });
    }catch(err){
         return res.status(500).json({
            message: "Error during AddSlot" 
         })
    }
}

export const allBooking = async(req,res)=>{
  try{
       const professor = await Professor.findById(req.user._id)
                    .populate('appointments').populate("availableSlots");
        if(!professor){
          return res.status(404).json({
            message:"Professor not found"
          })
        }
        res.status(200).json({
          BookedSlots:professor,
          message:"Booked Slots"
        })
  }catch(err){
         return res.status(500).json({
            message: "Error during AddSlot" 
         })
  }
}

export const manageBooking = async(req,res)=>{
  try{
      const {appointmentId} = req.params;
      const {status} = req.body;

     
      const appointment = await Appointment.findById(appointmentId);
        if (!appointment) {
        return res.status(404).json({ message: "Appointment not found" });
        }
      if(status==='cancelled'){ 
        appointment.status = 'cancelled';
        await appointment.save();
        return res.status(200).json({
          message:"Appointment cancelled Successfully"
        });
      }
       
      appointment.status = "scheduled";
      await appointment.save();
      res.status(200).json({
        message:"Appointment Scheduled Successfully"
      });

  }catch(err){
        return res.status(500).json({
            message: "Error during Scheduling appointment" 
         });
  }
}