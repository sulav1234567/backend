const Module = require("../models/module");
const Course = require("../models/course");
const User = require("../models/user");
const Lesson = require("../models/lesson");
const Assignment = require("../models/assignment");
const Quiz = require("../models/quiz");
const QuizQuestion = require("../models/quizquestion");
const AssignmentSubmission = require("../models/assignmentSubmission");
const path = require("path");
let { deletefile } = require("../config/multerconfig");
let filterarray = require("../utlits/filterarray.utlits");

const createLesson = async (req, res) => {
  let moduleid = req.params.moduleid;
  let userid = req.user.id;
  let file = req.file;
  console.log(req.body, req.file, moduleid)

  let deleteFile = () => {
    file && deletefile(file.filename);
  };
  if (!userid) {
    deleteFile();
    return res.status(400).json({
      message: "user is not logged in ",
    });
  }

  if (!moduleid) {
    deleteFile();
    return res.status(400).json({
      message: "moduleid not found",
    });
  }

  let module = await Module.findById(moduleid);

  if (!module) {
    deleteFile();
    return res.status(400).json({
      message: "module not found",
    });
  }
  var { title, discription, note, contenttype, contentUrl } = req.body;

  if (!title || !discription || !note || !contenttype) {
    deleteFile();
    return res.status(400).json({
      message: "do not leave any field empty",
    });
  }
  if (contenttype === "internetcontent" && !contentUrl) {
    deleteFile();
    return res.status(400).json({
      message: "please provide the url of the content",
    });
  }

  if (contenttype !== "internetcontent" && !file) {
    deleteFile();
    return res.status(400).json({
      message: "upload the file",
    });
  }

  if (contenttype == "internetcontent" && file) {
    deleteFile();
    file = null;
  }

  let filename = file?.filename || null;
  let fileextention = filename ? path.extname(filename) : null;
  let filemimetype = file?.mimetype;

  try {
    let createLesson = new Lesson({
      title,
      discription,
      note,
      module: module._id,
      content: {
        type: contenttype,
        url: contenttype === "internetcontent" ? contentUrl : file.path,
       
      },
      createdBy: userid,
    });

    if(contenttype!="internetcontent" && file){
      createLesson.content = {
        ...createLesson.content,
        name: filename,
        ext: fileextention ,
        filetype:filemimetype

      }
    }

    await createLesson.save();

    module.lessons.push(createLesson._id);

    await module.save();

    res.status(200).json({
      message: "lesson created successfully",
    });
  } catch (err) {
    deleteFile();
    console.log(err)
    return res.status(500).json({
      message: `internal server error: ${err.message}`,
    });
  }
};
const editLesson = async (req, res) => {
  let lessonid = req.params.lessonid;
  let file = req.file;
  let deleteFile = () => {
    file && deletefile(file.filename);
  };

  if (!lessonid) {
    deleteFile();
    return res.status(400).json({
      message: "lessonid not found",
    });
  }

  let lesson = await Lesson.findById(lessonid);

  if (!lesson) {
    deleteFile();
    return res.status(400).json({
      message: "module not found",
    });
  }
  const { title, discription, note, contenttype, contentUrl } = req.body;

  if (!title || !discription || !note || !contenttype) {
    deleteFile();
    return res.status(400).json({
      message: "do not leave any field empty",
    });
  }
  if (contenttype === "internetcontent" && !contentUrl) {
    deleteFile();
    return res.status(400).json({
      message: "please provide the url of the content",
    });
  }

  if (contenttype !== "internetcontent" && !req.file) {
    deleteFile();
    return res.status(400).json({
      message: "upload the file",
    });
  }

  if (contenttype === "internetcontent" && file) {
    deleteFile();
  }

  let filename = file?.filename || null;
  let fileextention = filename ? path.extname(filename) : null;

  try {
    lesson.title = title;
    lesson.discription = discription;
    lesson.note = note;
    lesson.content = {
      type: contenttype,
      url: contentUrl,
      name: file ? filename : null,
      ext: file ? fileextention : null,
    };

    await lesson.save();

    res.status(200).json({
      message: "lesson updated successfully",
    });
  } catch (err) {
    deleteFile();
    return res.status(500).json({
      message: `internal server error: ${err.message}`,
    });
  }
};

const deleteLesson = async (req, res) => {
  let lessonid = req.params.lessonid;

  if (!lessonid) {
    return res.status(400).json({
      message: "lessonid not found",
    });
  }
  let lesson = await Lesson.findById(lessonid);

  if (!lesson) {
    return res.status(400).json({
      message: "lesson not found",
    });
  }

  let assignmentids = lesson.assignments;
  let assignments = await Assignment.find({ _id: { $in: assignmentids } });
  let assignmentsubmissionids = assignments.flatMap(
    (a) => a.assignmentSubmissions,
  );
  let quizids = lesson.Quizes;
  let quizes = await Quiz.find({ _id: { $in: quizids } });
  let quizQuestionsids = quizes.flatMap((q) => q.questions);

  if (quizQuestionsids.length > 0) {
    await QuizQuestion.deleteMany({ _id: { $in: quizQuestionsids } });
  }

  if (quizQuestionsids.length > 0) {
    await Quiz.deleteMany({ _id: { $in: quizids } });
  }

  if (assignmentsubmissionids.length > 0) {
    await AssignmentSubmission.deleteMany({
      _id: { $in: assignmentsubmissionids },
    });
  }

  if (assignmentids.length > 0) {
    await Assignment.deleteMany({ _id: { $in: assignmentids } });
  }

  let deletelesson = await Lesson.deleteOne({ _id: lesson._id });

  if (!deletelesson) {
    return res.status(400).json({
      message: "lesson not deleted",
    });
  }

  if (lesson.content.type !== "internetcontent") {
    deletefile(lesson.content.name);
  }

  let module = await Module.findOne({ _id: lesson.module });

  if (!module) {
    return res.status(400).json({
      message: "module not found",
    });
  }

  module.lessons = filterarray(module.lessons, lesson._id);

  await module.save();

  res.status(200).json({
    message: "lesson deleted successfully",
  });
};

module.exports = {
  createLesson,
  editLesson,
  deleteLesson,
};
