import mongoose from 'mongoose'

const availabilitySchema = new mongoose.Schema({
  professor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Professor",   // Reference to Users collection
    required: true
  },
  date: { //available date
    type: Date,
    required: true
  },
  startTime: {
    type: String, // Store in "HH:mm" format (e.g., "09:30")
    required: true
  },
  endTime: {
    type: String, // Store in "HH:mm" format (e.g., "11:00")
    required: true
  },
   isBooked: { 
      type: Boolean, 
      default: false 
    }, 
})

export default mongoose.model("Availability",availabilitySchema); 