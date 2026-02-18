var mongoose = require("mongoose");

let assignmentSchema = new mongoose.Schema({
  title:{
    type:String,
    required:true
  },
  discription:{
    type:String,
    default:"N/A"
  },
 
  assignmentSubmissions:[
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"AssignmentSubmission"
    }
  ],
  allowedFileType:{
    type:String
  },
   lesson:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Lesson"
    }
  ,
  content:{
    type:{
        type:String,
        enum:["youtube","video","image","application"]
    },
    url:{
        type:String,

    },
    other:{
        type:{
            type:String
        },
        url:{
            type:String
        },
        ext:{
            type:String
        },
        name:{
            type:String
        }

    }
  },
  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  
},
{timestamps:true});

module.exports = mongoose.model("Assignment", assignmentSchema);
