var mongoose = require("mongoose");

let lessonSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    discription: {
      type: String,
      default: "N/A",
    },
    Quizes: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Quiz",
      },
    ],
    note: {
      type: String,
      default: "N/A",
    },
    assignments: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Assignment",
      },
    ],
    module: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Module",
    },
    content: {
      type: {
        type: String,
        enum: ["internetcontent","file"],
      },

      url: {
        type: String,
      },
      ext: {
        type: String,
      },
      name: {
        type: String,
      },
      filetype:{
        type:String
      }
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Lesson", lessonSchema);
