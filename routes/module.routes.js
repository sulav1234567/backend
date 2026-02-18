var express = require("express");
var {createModule,deleteModule,editModule} = require("../controller/modules.controller");
const router =  express.Router();
const {authUser,allowroles} = require("../middlewares/protected.middleware")
const {upload,deletefile}=require("../config/multerconfig")

router.post("/create/:cid",authUser,allowroles("admin"),upload("image").none(),createModule)
router.post("/delete/:moduleid",authUser,allowroles("admin"),upload("image").none(),deleteModule)
router.post("/edit/:moduleid",authUser,allowroles("admin"),upload("image").none(),editModule)


module.exports = router;