import mongoose from 'mongoose'
import Availability from './Availability.js'

const appointmentSchema = new mongoose.Schema({
    student:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Student',
        required:true
    },
    professor:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Professor',
        required:true
    },
    availability:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'Availability',
        required:true
    },
    status: {
    type: String,
    enum: ["pending", "scheduled", "cancelled"],
    default: "pending"
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

export default mongoose.model("Appointment",appointmentSchema);