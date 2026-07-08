const mongoose=require("mongoose")

const ApplicationSchema=new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
    company:{type:String,required:true,trim:true},
    role:{type:String,required:true,trim:true},
    jobType:{type:String,enum:["Internship","Full-Time","Part-Time"],default:"Internship"},
    applicationLink:{type:String,default:""},
    location:{type:String,default:""},
    status:{type:String,enum:["Saved","Applied","Interview","Offer","Rejected"],default:"Saved"},
    dateApplied:{type:Date,default:Date.now},
    deadline:{type:Date,default:null},
    notes:{type:String,default:""}
},{timestamps:true})

const Application=mongoose.model("Application",ApplicationSchema)

module.exports=Application