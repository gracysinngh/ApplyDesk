const ServiceData=require('../services/User.services')

const handleError=(res,error)=>{
    const message=error.message || "Something went wrong"

    if(message === "User not found"){
        return res.status(404).json({message})
    }

    if(message === "Invalid"){
        return res.status(401).json({message:"Invalid credentials"})
    }

    if(message === "Email already exists"){
        return res.status(409).json({message})
    }

    return res.status(400).json({message})
}

const signup=async(req,res)=>{
    try{
        const data=await ServiceData.Signup(req.body)
        res.status(201).json(data)
    }catch(error){
        handleError(res,error)
    }
}

const login=async(req,res)=>{
    try{
        const data=await ServiceData.Login(req.body.email,req.body.password)
        res.json(data)
    }catch(error){
        handleError(res,error)
    }
}

const me=async(req,res)=>{
    try{
        const data=await ServiceData.Me(req.user.id)
        res.json(data)
    }catch(error){
        handleError(res,error)
    }
}

const updateMe=async(req,res)=>{
    try{
        const data=await ServiceData.UpdateMe(req.user.id,req.body)
        res.json(data)
    }catch(error){
        handleError(res,error)
    }
}


module.exports={
    signup,login,me,updateMe
}