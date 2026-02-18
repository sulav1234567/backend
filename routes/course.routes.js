var express = require("express");
var {create,edit, deletecourse} = require("../controller/course.controller");
const router =  express.Router();
const {authUser,allowroles} = require("../middlewares/protected.middleware")
const {upload,deletefile}=require("../config/multerconfig")

router.post("/create",authUser,allowroles("admin"),upload("image").single("courseimage"),create);
router.post("/edit/:id",authUser,allowroles("admin","instructor", "user"),edit);
router.post("/delete/:id",authUser,allowroles("admin"),deletecourse);



module.exports = router;