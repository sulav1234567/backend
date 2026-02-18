var express = require("express");
var {login,register,logout} = require("../controller/authController");
var refreshToken = require ("../controller/auth.Token.Controller")
var {authUser}=require("../middlewares/protected.middleware")
const router =  express.Router();
const {upload} = require("../config/multerconfig")
const User = require("../models/user")
let seedGender = async()=>{

    await User.updateMany({},{
        $set:{nationality:"nepali"}
    })

}





router.post("/login",login);
router.post("/register",register);
router.post("/token/refresh",refreshToken);
router.post("/logout",logout)

router.post("/getinfo",authUser,async(req,res)=>{
    let user = req.user;

    return res.status(200).json({
        user:user
    })

})



module.exports = router;