const Module = require("../models/module");
const Course = require("../models/course");
const User = require("../models/user");
const Lesson = require("../models/lesson")
const Assignment = require("../models/assignment")
const AssignmentSubmission= require("../models/assignmentSubmission")
const Path = require("path");
const { deletefile } = require("../config/multerconfig");
const filterArray = require("../utlits/filterarray.utlits")

const create = async (req, res) => {
  const {
    title,
    discription,
    instructor,
    startingdate,
    level,
    discount,
    category,
    allowEnrollment,
    enableCertification,
    enableDiscussion,
    price,
  } = req.body;
  console.log(req.body)

  const file = req.file;

  // Helper: convert string boolean to actual boolean
  const boolCheck = (value) => (value === "true" ? true : value === "false" ? false : null);

  // Convert boolean fields
  const booleanFields = {
    allowEnrollment: boolCheck(allowEnrollment),
    enableCertification: boolCheck(enableCertification),
    enableDiscussion: boolCheck(enableDiscussion),
  };

  // Required fields validation
  if (
    !title ||
    !discription ||
    !category ||
    !file ||
    !instructor ||
    !startingdate ||
    !level ||
    discount == null ||
    price == null ||
    Object.values(booleanFields).some((v) => v === null)
  ) {
    // Delete uploaded file if validation fails
    if (file) deletefile(file.filename);
    return res.status(400).json({ message: "Do not leave any field empty or invalid" });
  }

  // Validate numeric fields
  if (isNaN(Number(price)) || isNaN(Number(discount))) {
    if (file) deletefile(file.filename);
    return res.status(400).json({
      field: "price",
      message: "Enter a valid number for price and discount",
    });
  }

  // Validate user
  const userId = req.user?._id;
  if (!userId) {
    if (file) deletefile(file.filename);
    return res.status(401).json({ message: "Please login first" });
  }

  const user = await User.findById(userId);
  if (!user) {
    if (file) deletefile(file.filename);
    return res.status(404).json({ message: "User not found" });
  }

  try {
    const course = await Course.create({
      title,
      discription,
      createdBy: user._id,
      category,
      image: {
        url: file.path,
        ext: Path.extname(file.originalname),
        name: file.filename,
      },
      settings: booleanFields,
      price: Number(price),
      discount: Number(discount),
      instructor,
      startingDate: startingdate,
      level,
    });

    // Add course to user's created courses
    user.createdCourses.push(course._id);
    await user.save();

    return res.status(200).json({
      message: "Course created successfully",
      courseId: course._id,
    });
  } catch (error) {
    if (file) deletefile(file.filename);
    console.error("Create course error:", error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const edit = async (req, res) => {
  try {
    const courseId = req.params.id;

    const {
      title,
      discription,
      category,
      status,
      allowEnrollment,
      enableEnrollment,
      requireApproval,
      price,
      currency,
    } = req.body;

    

    // 1️⃣ Check login
    const userId = req.user._id;
    if (!userId) {
      return res.status(401).json({
        message: "Please login first",
      });
    }

    // 2️⃣ Validate fields
    if (
      !title ||
      !discription ||
      !category ||
      !status ||
      allowEnrollment == null ||
      enableEnrollment == null ||
      requireApproval == null ||
      price == null ||
      !currency
    ) {
      return res.status(400).json({
        message: "Do not leave any field empty",
      });
    }

    if (isNaN(Number(price))) {
      return res.status(400).json({
        field: "price",
        message: "Enter a valid price",
      });
    }

    if (
      typeof allowEnrollment !== "boolean" ||
      typeof enableEnrollment !== "boolean" ||
      typeof requireApproval !== "boolean"
    ) {
      return res.status(400).json({
        message: "Boolean fields must be true or false",
      });
    }

    // 3️⃣ Find course
    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({
        message: "Course not found",
      });
    }

    if (!userId) {
      return res.status(401).json({
        message: "please login first",
      });
    }

    // 4️⃣ Ownership check
    if (course.createdBy.toString() !== userId.toString()) {
      return res.status(403).json({
        message: "You are not allowed to edit this course",
      });
    }

    // 5️⃣ Update fields
    course.title = title;
    course.discription = discription;
    course.category = category;
    course.status = status;
    course.price = price;
    course.currency = currency;
    course.settings.allowEnrollment = allowEnrollment;
    course.settings.enableEnrollment = enableEnrollment;
    course.settings.requireApproval = requireApproval;

    await course.save();

    return res.status(200).json({
      message: "Course updated successfully",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Internal server error",
    });
  }
};

const deletecourse = async (req,res)=>{
  const courseid = req.params.id

  if (!courseid){
    return res.status(404).json({
      message:"course id not found"
    })
  }


  let course= await Course.findById(courseid)

  if(!course){
    return res.status(404).json({
      message:"course not found"
    })

  }

  let user = await User.findById(course.createdBy);
  if(!user){
    return res.status(404).json({
      message:"creater not found"
    })

  }

  let module = await Module.find({_id:{$in:course.modules}})
  let lessonids = module.flatMap(m=>m.lessons);
  let lessons = await Lesson.find({_id:{$in:lessonids}});

   let assignmentids = lessons.flatMap(l=>l.assignments)
    let assignment = await Assignment.find({_id:{$in:assignmentids}})
  
    let assignmentSubmissionIds = assignment.flatMap(as=>as.assignmentSubmissions);
  
  
    await AssignmentSubmission.deleteMany({_id:{$in:assignmentSubmissionIds}});
    await Assignment.deleteMany({_id:{$in:assignmentids}});
    await Lesson.deleteMany({_id:{$in:module.lessons}});
    await Module.deleteMany({_id:{$in:course.modules}})

    let deletedCourse = await Course.deleteOne({_id:course._id})
  
    if(deletedCourse.deletedCount===0){
      return res.status(400).json({
        message:"module not deleted"
      })
    }

  user.createdCourses = filterArray(user.createdCourses,course._id);

  await user.save();
  deletefile(course.image.name)

  res.status(200).json({
    message:"course deleted successfully"
  })






  

}

module.exports = { create, edit,deletecourse };
