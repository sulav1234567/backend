var express = require("express");
var { login, register, logout } = require("../controller/authController");
var refreshToken = require("../controller/auth.Token.Controller");
var { authUser } = require("../middlewares/protected.middleware");
const router = express.Router();
const { upload } = require("../config/multerconfig");
const User = require("../models/user");
const Course = require("../models/course");
const Lesson = require("../models/lesson")
router.post("/getcourses", authUser, async (req, res) => {
  let user = req.user;

  let Courses = await Course.find({
    _id: { $in: user.createdCourses },
  }).populate([
    {
      path: "createdBy",
      select: "Fname Lname",
    },
    {
      path: "modules",
      populate:{
        path:"lessons"
      }
    },
  ]);

  res.status(200).json({
    courses: Courses,
  });
});

router.post("/getlessoninfo/:lessonid",authUser,async(req,res)=>{
  let lessonid = req.params.lessonid;
  if(!lessonid){
    return res.status(401).json({
      message:"lesson id not found"
    })
  }

  let lesson = await Lesson.findById(lessonid);

  if(!lesson){
    return res.status(401).json({
      message:"lesson not found"
    })
  }

  res.status(200).json({
    lesson:lesson
  })


})

module.exports = router;
