const User = require("../models/User.models")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")

const JWT_SECRET=process.env.JWT_SECRET || "applyflow-secret"

const buildAuthPayload=(user)=>({
    token:jwt.sign({id:user._id},JWT_SECRET,{expiresIn:"7d"}),
    user:{
        id:user._id,
        name:user.name,
        email:user.email,
        createdAt:user.createdAt,
        updatedAt:user.updatedAt
    }
})

const Signup=async(data)=>{
    const email=(data.email || "").trim().toLowerCase()
    const existingUser=await User.findOne({email})

    if(existingUser){
        throw new Error("Email already exists")
    }

    const user=await User.create({
        name:(data.name || "").trim(),
        email,
        password:data.password,
    })

    return buildAuthPayload(user)
}


const Login=async(email,password)=>{
    const normalizedEmail=(email || "").trim().toLowerCase()
    const user=await User.findOne({email:normalizedEmail})
    if(!user){
        throw new Error("User not found")
    }
    const isMatch=await bcrypt.compare(password,user.password)
    if(!isMatch){
        throw new Error("Invalid")
    }

    return buildAuthPayload(user)
}

const Me=async(userId)=>{
    const user=await User.findById(userId)

    if(!user){
        throw new Error("User not found")
    }

    return {
        id:user._id,
        name:user.name,
        email:user.email,
        createdAt:user.createdAt,
        updatedAt:user.updatedAt,
    }
}

const UpdateMe=async(userId,data)=>{
    const updates={}

    if(data.name && data.name.trim()){
        updates.name=data.name.trim()
    }

    const user=await User.findByIdAndUpdate(userId,updates,{new:true,runValidators:true}).select("-password")

    if(!user){
        throw new Error("User not found")
    }

    return {
        id:user._id,
        name:user.name,
        email:user.email,
        createdAt:user.createdAt,
        updatedAt:user.updatedAt,
    }
}

module.exports={Signup,Login,Me,UpdateMe}
