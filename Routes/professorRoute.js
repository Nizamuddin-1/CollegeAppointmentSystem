import express from 'express';
const router = express.Router();
import {auth} from '../middleware/auth.js'
import {professorRegister,professorLogin,addAvailableSlots,allBooking,manageBooking} from '../Controller/professor.js'
 
router.post("/register",professorRegister);
router.post("/login",professorLogin);
router.post("/availibility",auth,addAvailableSlots);
router.get("/myBooking",auth,allBooking);
router.put("/manageBooking/:appointmentId",manageBooking);

export default router;
