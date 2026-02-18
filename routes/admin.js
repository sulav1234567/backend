var express = require("express")

var User = require('../models/user');
var Course = require('../models/course');
var Module = require('../models/module');
var Lesson = require('../models/lesson');
var Assignment = require('../models/assignment');
var AssignmentSubmission = require('../models/assignmentSubmission');
var Quiz = require('../models/quiz');
var QuizQuestion = require ('../models/quizquestion')
var mongoose = require("mongoose")
var {upload} = require("../config/multerconfig")

module.exports = express.Router()
