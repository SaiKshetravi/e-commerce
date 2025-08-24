import express from 'express';
import colors from 'colors';
import dotenv from 'dotenv';
import morgan from 'morgan';
import mongoose from 'mongoose';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoute.js';
import cors from 'cors';

dotenv.config();
connectDB();

const app=express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use('/api/v1/auth',authRoutes);
app.get('/',(req,res)=>{
    res.send({
        message:'Welcome to the e-commerce Api',

    })
})
const PORT=process.env.PORT||5000;
app.listen(PORT,()=>{
    console.log(`Server is running on ${PORT}`);

})
