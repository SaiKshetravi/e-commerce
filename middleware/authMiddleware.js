import JWT from 'jsonwebtoken'
import userModel from "../models/usermodel.js";
// filepath: d:\e commerce mern\middleware\authMiddleware.js
export const requireSignIn=async(req,res,next)=>{
    try{
    const token = req.headers.authorization?.replace("Bearer ", "");
    if(!token){
        return res.status(401).send({success:false,message:"jwt must be provided"});
    }
    const decode=JWT.verify(token,process.env.SECURITY_KEY);
    req.user=decode;
    next();
}
catch(error){
    console.log(error);
}
};

export const isAdmin=async(req,res,next)=>{
    try{
        const user=await userModel.findById(req.user.id)
        if(user.role!==1){
            return res.status(401).send({
                success:false,
                message:'Unauthorized Access'
            }) 
               }
               else{
                next();
               }
    }catch(error){
    console.log(error);
    res.status(401).send({ success: false, message: "Invalid or expired token" });
}
    }
