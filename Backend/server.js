require('dotenv').config()

const express=require('express')
const { default: mongoose } = require('mongoose')
const authRouter = require('./routes/User.routes')
const applicationRouter = require('./routes/Application.routes')
const cors=require('cors')

const app=express()
app.use(express.json())
app.use(cors())



async function connectdb(){
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected")
}

connectdb()

const PORT=process.env.PORT || 3001


app.use("/api/auth",authRouter)
app.use("/api/applications",applicationRouter)




app.listen(PORT)