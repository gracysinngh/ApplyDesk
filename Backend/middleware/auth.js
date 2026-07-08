const jwt=require("jsonwebtoken")
const User=require("../models/User.models")

const JWT_SECRET=process.env.JWT_SECRET || "applyflow-secret"

const auth=async(req,res,next)=>{
    const header=req.headers.authorization || ""
    const token=header.startsWith("Bearer ") ? header.slice(7) : null

    if(!token){
        return res.status(401).json({message:"Unauthorized"})
    }

    try{
        const payload=jwt.verify(token,JWT_SECRET)
        const user=await User.findById(payload.id).select("-password")

        if(!user){
            return res.status(401).json({message:"Unauthorized"})
        }

        req.user={
            id:user._id,
            name:user.name,
            email:user.email,
        }

        next()
    }catch(error){
        return res.status(401).json({message:"Unauthorized"})
    }
}

module.exports=auth