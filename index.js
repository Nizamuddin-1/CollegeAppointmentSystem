import express from 'express'
const app = express();
import dotenv from 'dotenv'
dotenv.config();
import {db} from './config/database.js';
const PORT = process.env.PORT || 4000;
app.use(express.json());
import professorRoute from './Routes/professorRoute.js';
import studentRoute from './Routes/studentRoute.js';
app.use('/api/v1/students',studentRoute);
app.use('/api/v1/professor',professorRoute);
db();
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});