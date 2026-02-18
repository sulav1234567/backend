var mongoose = require("mongoose");

let userSchema = new mongoose.Schema({
  Fname: {
    type: mongoose.Schema.Types.String,
    required: true,
    trim:true
  },
  Lname: {
    type: mongoose.Schema.Types.String,
    required: true,
    trim:true
  },
  email: {
    value: {
      type: mongoose.Schema.Types.String,
      required: true,
      unique: true,
      trim:true,
      lowercase:true,
      match:[/^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,"enter a valid email"]
    },
    isVerified: {
      type: mongoose.Schema.Types.Boolean,
      default: false,
    },
    verifiedAt: {
      type: mongoose.Schema.Types.Date,
      default: new Date().getDate(),
    },
  },
  phonenumber: {
    value: {
      type: mongoose.Schema.Types.Number,
      required: true,
      unique: true,
      trim:true,
      match:[/^\d{10}$/,"phone number must be exactly of 10 digits"]
    },
    isVerified: {
      type: mongoose.Schema.Types.Boolean,
      default: false,
    },
    verifiedAt: {
      type: mongoose.Schema.Types.Date,
      default: new Date().getDate(),
    },
  },
  password:{
    type:mongoose.Schema.Types.String,
    required:true
  },
  username:{
    type:mongoose.Schema.Types.String,
    required:true,
    unique:true
  },
  role:{
    type:mongoose.Schema.Types.String,
    enum:["user","instructer","admin"],
    default:"user"
  },
  status:{
    type:mongoose.Schema.Types.String,
    enum:["active","suspended","inactive"],
    default:"active"

  },
  profilepicture:{
    name:String,
    ext:String,
    path:String
  },
  gender:{
    type:String,
    enum:["male","female","others"]
  },

  nationality:{
    type:String,
    enum:["nepali"]
  },

  // now other details
  createdCourses:[{
     type:mongoose.Schema.Types.ObjectId,
    ref:"Course"
  }],
  enrolledCourses:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Course"
  }],
  completedCourses:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Course"
  }],

  grades:[
    {
        course:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"Course"
        },
        grade:{
            type:mongoose.Schema.Types.Number,
        }

    }
  ],
  refreshToken:{
    type:String
  }
},
{timestamps:true});

module.exports = mongoose.model("User", userSchema);
