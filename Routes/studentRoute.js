import express from 'express';
const router = express.Router(); 
import {studentRegister,studentLogin,allProfessor,allAvailableSlots,bookSlot,myBookSlots} from '../Controller/student.js'
import { auth } from '../middleware/auth.js';

router.post('/register',studentRegister);
router.post('/login',studentLogin);
router.get('/get-all-professor',auth,allProfessor);
router.get("/get-all-slots/:professorId",auth,allAvailableSlots);
router.post("/book-slot/:professorId/:slotId",auth,bookSlot);
router.get("/my-appointments",auth,myBookSlots);

export default router;