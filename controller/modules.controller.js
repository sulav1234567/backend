const Module = require("../models/module");
const Course = require("../models/course");
const User = require("../models/user");
const Lesson = require("../models/lesson")
const Assignment = require("../models/assignment")
const AssignmentSubmission= require("../models/assignmentSubmission")

const createModule = async (req, res) => {
  const courseid = req.params.cid;
  const userid = req.user?._id;
  let { moduletitle, modulediscription } = req.body;
  console.log(moduletitle, modulediscription);
  if (!userid) {
    return res.status(401).json({
      message: "user not found or login again",
    });
  }

  if (!courseid) {
    return res.status(401).json({
      message: "course id not found",
    });
  }
  if (!moduletitle || !modulediscription) {
    return res.status(401).json({
      message: "do not leave any field empty",
    });
  }
  const course = await Course.findById(courseid);
  const user = await User.findById(userid);

  if (!course) {
    return res.status(401).json({
      message: "course  not found",
    });
  }
  if (!user) {
    return res.status(401).json({
      message: "user  not found",
    });
  }

  const module = new Module({
    title:moduletitle,
    discription:modulediscription,
    Course: course._id,
    createdBy: user._id,
  });
  course.modules.push(module._id);
  await course.save();

  await module.save();

  res.status(200).json({
    message: `Module Created: ${module._id}`,
  });
};
const editModule=async(req,res)=>{

  const moduleid = req.params.moduleid;
  let { moduletitle, modulediscription } = req.body;
 
  if (!moduleid) {
    return res.status(401).json({
      message: "course id not found",
    });
  }
  if (!moduletitle || !modulediscription) {
    return res.status(401).json({
      message: "do not leave any field empty",
    });
  }
  
  let findModule=await Module.findById(moduleid);

  if(!findModule){
    return res.status(401).json({
      message:"module not found"
    })
  }
 findModule.title=moduletitle;
 findModule.discription=modulediscription;


  await findModule.save();

  res.status(200).json({
    message: `Module edited: ${findModule._id}`,
  });

}
const deleteModule = async(req,res)=>{
  const moduleid = req.params.moduleid;
   if(!moduleid){
    return res.status(401).json({
      message:"moduleid not found"
    })
   }
  const module = await Module.findById(moduleid);

  if(!module){
    return res.status(401).json({
      message:"module not found"
    })
  }

  let lessons = await Lesson.find({_id:{$in:module.lessons}}) 

  let assignmentids = lessons.flatMap(l=>l.assignments)
  let assignment = await Assignment.find({_id:{$in:assignmentids}})

  let assignmentSubmissionIds = assignment.flatMap(as=>as.assignmentSubmissions);


  await AssignmentSubmission.deleteMany({_id:{$in:assignmentSubmissionIds}});
  await Assignment.deleteMany({_id:{$in:assignmentids}});
  await Lesson.deleteMany({_id:{$in:module.lessons}});
  let deletedModule = await Module.deleteOne({_id:module._id});

  if(deletedModule.deletedCount===0){
    return res.status(400).json({
      message:"module not deleted"
    })
  }
  let course = await Course.findOne({_id:module.Course})

  course.modules = course.modules.filter(m=>m.toString()!=module._id.toString())
  await course.save();
  return res.status(200).json({
      message:"module deleted"
    })

 
}

module.exports = {
  createModule,
  deleteModule,
  editModule
};
