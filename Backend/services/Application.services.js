const mongoose=require("mongoose")
const Application=require("../models/Application.models")

const parseDate=(value)=>{
    if(!value){
        return null
    }

    const date=new Date(value)
    return Number.isNaN(date.getTime()) ? null : date
}

const buildSearchQuery=(userId,query)=>{
    const filters={userId}

    if(query.status && query.status !== "All"){
        filters.status=query.status
    }

    if(query.search){
        filters.$or=[
            {company:{$regex:query.search,$options:"i"}},
            {role:{$regex:query.search,$options:"i"}},
        ]
    }

    return filters
}

const normalizeApplication=(payload)=>({
    company:(payload.company || "").trim(),
    role:(payload.role || "").trim(),
    jobType:payload.jobType || "Internship",
    applicationLink:(payload.applicationLink || "").trim(),
    location:(payload.location || "").trim(),
    status:payload.status || "Saved",
    dateApplied:parseDate(payload.dateApplied) || new Date(),
    deadline:parseDate(payload.deadline),
    notes:(payload.notes || "").trim(),
})

const createApplication=async(userId,data)=>{
    return await Application.create({
        userId,
        ...normalizeApplication(data),
    })
}

const getApplications=async(userId,query)=>{
    const filters=buildSearchQuery(userId,query)
    const sortOrder=query.sort === "oldest" ? 1 : -1

    return await Application.find(filters).sort({createdAt:sortOrder})
}

const getApplicationById=async(userId,id)=>{
    if(!mongoose.Types.ObjectId.isValid(id)){
        throw new Error("Application not found")
    }

    const application=await Application.findOne({_id:id,userId})

    if(!application){
        throw new Error("Application not found")
    }

    return application
}

const updateApplication=async(userId,id,data)=>{
    if(!mongoose.Types.ObjectId.isValid(id)){
        throw new Error("Application not found")
    }

    const application=await Application.findOneAndUpdate(
        {_id:id,userId},
        normalizeApplication(data),
        {new:true,runValidators:true}
    )

    if(!application){
        throw new Error("Application not found")
    }

    return application
}

const updateApplicationStatus=async(userId,id,status)=>{
    if(!mongoose.Types.ObjectId.isValid(id)){
        throw new Error("Application not found")
    }

    const application=await Application.findOneAndUpdate(
        {_id:id,userId},
        {status},
        {new:true,runValidators:true}
    )

    if(!application){
        throw new Error("Application not found")
    }

    return application
}

const deleteApplication=async(userId,id)=>{
    if(!mongoose.Types.ObjectId.isValid(id)){
        throw new Error("Application not found")
    }

    const application=await Application.findOneAndDelete({_id:id,userId})

    if(!application){
        throw new Error("Application not found")
    }

    return {message:"Application deleted successfully"}
}

const getSummary=async(userId)=>{
    const applications=await Application.find({userId}).sort({createdAt:-1})
    const counts={
        total:applications.length,
        saved:0,
        applied:0,
        interview:0,
        offer:0,
        rejected:0,
    }

    applications.forEach((application)=>{
        const key=application.status.toLowerCase()
        if(Object.prototype.hasOwnProperty.call(counts,key)){
            counts[key]+=1
        }
    })

    return {
        counts,
        recentApplications:applications.slice(0,5),
    }
}

module.exports={
    createApplication,
    getApplications,
    getApplicationById,
    updateApplication,
    updateApplicationStatus,
    deleteApplication,
    getSummary,
}