const mongoose=require("mongoose");
const bcrypt=require("bcrypt")

const UserSchema=new mongoose.Schema({
    name:{type:String,required:true,trim:true},
    email:{type:String,required:true,unique:true,trim:true,lowercase:true},
    password:{type:String,required:true,minlength:6}
},{timestamps:true})


UserSchema.pre("save",async function(){
    if(!this.isModified("password")){
        return
    }

    const hashedPassword=await bcrypt.hash(this.password,10)
    this.password=hashedPassword
})

UserSchema.set("toJSON",{
    transform:(_,ret)=>{
        delete ret.password
        return ret
    }
})

const User=mongoose.model('User',UserSchema)


module.exports=User