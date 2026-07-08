const ApplicationServices=require("../services/Application.services")

const handleError=(res,error)=>{
    const message=error.message || "Something went wrong"

    if(message === "Application not found"){
        return res.status(404).json({message})
    }

    return res.status(400).json({message})
}

const list=async(req,res)=>{
    try{
        const applications=await ApplicationServices.getApplications(req.user.id,req.query)
        res.json(applications)
    }catch(error){
        handleError(res,error)
    }
}

const summary=async(req,res)=>{
    try{
        const data=await ApplicationServices.getSummary(req.user.id)
        res.json(data)
    }catch(error){
        handleError(res,error)
    }
}

const create=async(req,res)=>{
    try{
        const application=await ApplicationServices.createApplication(req.user.id,req.body)
        res.status(201).json(application)
    }catch(error){
        handleError(res,error)
    }
}

const details=async(req,res)=>{
    try{
        const application=await ApplicationServices.getApplicationById(req.user.id,req.params.id)
        res.json(application)
    }catch(error){
        handleError(res,error)
    }
}

const update=async(req,res)=>{
    try{
        const application=await ApplicationServices.updateApplication(req.user.id,req.params.id,req.body)
        res.json(application)
    }catch(error){
        handleError(res,error)
    }
}

const updateStatus=async(req,res)=>{
    try{
        const application=await ApplicationServices.updateApplicationStatus(req.user.id,req.params.id,req.body.status)
        res.json(application)
    }catch(error){
        handleError(res,error)
    }
}

const remove=async(req,res)=>{
    try{
        const data=await ApplicationServices.deleteApplication(req.user.id,req.params.id)
        res.json(data)
    }catch(error){
        handleError(res,error)
    }
}

module.exports={
    list,
    summary,
    create,
    details,
    update,
    updateStatus,
    remove,
}