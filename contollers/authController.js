
import userModel from "../models/usermodel.js";
import { hashPassword,comparePassword } from "./../helpers/authHelper.js";
import JWT from 'jsonwebtoken';

export const registerController=async (req,res)=>{
   try{
    const {name,email,password,phone,address,answer}=req.body
    if(!name){
        return res.send({message:'Name is required'})
    }
    if(!email){
        return res.send({message:'Email is required'})
    }
    if(!password){
        return res.send({message:'Password is required'})
    }
    if(!phone){
        return res.send({message:'Phone number is required'})
    }
    if(!address){
        return res.send({message:'Address is required'})
    }
    if(!answer){
        return res.send({message:'Answer is required'})
    }
    const existingUser=await userModel.findOne({email})
    if(existingUser){
        return res.status(200).send({
            success:false,
            message:'user already exists',
        })

    }
    const hashedPassword=await hashPassword(password);

    const user=new userModel({name,email,phone,address,password:hashedPassword,answer});
     await user.save();
    res.status(201).send({
      success: true,
      message: 'User registered successfully',
      user: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address,
        answer:user.answer,
        _id: user._id,
      },
    });



   } catch(error){
    console.log(error);
    res.status(500).send({
        success:false,
        message:'Error in registration',
        error:error.message
        
    })
   }
};

export const loginController=async(req,res)=>{
    try{
        const {email,password}=req.body;
        if(!email||!password){
            return res.status(400).send({
                success:false,
                message:'Invalid email or password'
            })
        }
        const user=await userModel.findOne({email});
        if(!user){
            return res.status(404).send({
                success:false,
                message:'User not found'
            })
        }
        const match=await comparePassword(password,user.password)
        if(!match){
            return res.status(200).send({
               success:false,
               message:'invalid password'
            })
        }
        const token= await JWT.sign({id:user._id},process.env.SECURITY_KEY,{
            expiresIn:'1d',
        });
        res.status(200).send({
            success:true,
            message:'login successfully',
            user:{
                name:user.name,
                email:user.email,
                phone:user.phone,
                address:user.address,

            },
            token,
        });
    }
    catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:'error in login',
            error:error.message,
        })
    }

};
export const forgetPasswordController=async(req,res)=>
{
    try{
        const{email,answer,newPassword}=req.body;
        if(!email){
            res.status(400).send({message:'Email is required'});

        }
        if(!answer){
            res.status(400).send({message:'Answer is required'});

        }
        if(!newPassword){
            res.status(400).send({message:'New password is required'});
        }
        const user=await userModel.findOne({email,answer});
        if(!user){
            return res.status(404).send({
                success:false,
                message:'Wrong email or answer'

            });
        }
        const hashed=await hashPassword(newPassword);
        await userModel.findByIdAndUpdate(user._id,{password:hashed});
        res.status(200).send({

            success:true,
            message:'Password reset successfully',
        });
    }catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Something went wrong",
            error,
        });
    }
};




export const  testController=(req,res)=>{
    try{
        res.send('protected route');
    }catch(error){
        console.log(error);
        res.status(500).send({
            success:false,
            message:"Something went wrong",
            error,
        });
    }
}
