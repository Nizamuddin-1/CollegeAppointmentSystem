import mongoose from "mongoose";

const professorSchema = new mongoose.Schema({
 
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true},
     name: { type: String, required: true },
  appointments: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Appointment",
    },
  ],
  availableSlots: [
      {
        type : mongoose.Schema.Types.ObjectId,
        ref:"Availability"
      }
  ],
});
 

export default mongoose.model("Professor",professorSchema);
