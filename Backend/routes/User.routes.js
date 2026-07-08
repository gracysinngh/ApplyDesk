const express=require('express')
const { login, signup, me, updateMe } = require('../controllers/User.controller')
const auth=require('../middleware/auth')
const router=express.Router()


router.post("/signup",signup)
router.post("/login",login)
router.get("/me",auth,me)
router.patch("/me",auth,updateMe)


module.exports=router