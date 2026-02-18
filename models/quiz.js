var mongoose = require("mongoose");

let quizSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    discription: {
      type: String,
      default: "N/A",
    },

    questions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "QuizQuestion",
      },
    ],
    lesson: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Lesson",
    },
    participants: [
      {
        participant: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        score: {
          type: Number,
          default: 0,
        },
        performance: [{
          question: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "QuizQuestion",
          },
          answer: {
            type: Number,
            required: true,
          },
        }],
      },
    ],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    suffleQuestion:{
        type:Boolean,
        default:false
    },
    allowReplay:{
        type:Boolean,
        default:false
    }
  },
  { timestamps: true },
);

module.exports = mongoose.model("Quiz", quizSchema);
