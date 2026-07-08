const express=require("express")
const auth=require("../middleware/auth")
const ApplicationController=require("../controllers/Application.controller")

const router=express.Router()

router.use(auth)

router.get("/summary",ApplicationController.summary)
router.get("/",ApplicationController.list)
router.post("/",ApplicationController.create)
router.get("/:id",ApplicationController.details)
router.put("/:id",ApplicationController.update)
router.patch("/:id/status",ApplicationController.updateStatus)
router.delete("/:id",ApplicationController.remove)

module.exports=router