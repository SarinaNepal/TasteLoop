const userModel= require("../models/user.model")
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');

async function registerUser(req,res){
    const {fullname,email,password}=req.body;
    const isUserAlreadyExists=await userModel.findOne({email})
    if(isUserAlreadyExists){
        return res.status(4000).json({
            message:"user already exists"
        })
    }
    const hashedPassword=  await bcrypt.hash(password,10);
    const user=await userModel.create(
        {
            fullname,
            email,
            password:hashedPassword
        }
    )
    const token=jwt.sign({
        id:user._id,

    },"31aac24dd4840c78f3e0d0b2146fd7cdcebc6bac53f518c5")
    res.cookie("token",token)
    res.status(201).json({
        message:"user registered successfully",
        user:{
            _id:user._id,
            email:user.email,
            fullname:user.fullname
        }
    })
}
module.exports={
    registerUser
}