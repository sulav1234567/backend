var mongoose = require("mongoose");

let quizQuestionSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    options: [
      {
        type: String,
      },
    ],
    correctAnswer: {
      type: Number,
      required: true,
    },
    quiz:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Quiz"
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("QuizQuestion",quizQuestionSchema);
