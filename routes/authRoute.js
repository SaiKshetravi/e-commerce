import express from 'express';
import { registerController,loginController,testController,forgetPasswordController } from '../contollers/authController.js';
import { requireSignIn,isAdmin} from'../middleware/authMiddleware.js';
const router=express.Router();
router.post('/register',registerController);
router.post('/login',loginController);
router.post('/forgot-password',forgetPasswordController);
router.get('/test',requireSignIn,isAdmin,testController);
router.get("/admin-auth",requireSignIn,isAdmin,(req,res)=>{
  res.status(200).send({ok:true});
});

router.get('/user-auth',requireSignIn,(req,res) => {
  res.json({
    success:true,
    message:"User is authenticated",
    user:req.user
  });
})
export default router; 