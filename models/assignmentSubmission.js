var mongoose = require("mongoose");

let assignmentSubmissionSchema = new mongoose.Schema({
  
 
  assignment:
    {
        type:mongoose.Schema.Types.ObjectId,
        ref:"Assignment"
    }
  ,
  content:{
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

    
  },
  remarks:{
    type:String,
    default:"N/A"
  },
  SubmittedBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  
},
{timestamps:true});

module.exports = mongoose.model("AssignmentSubmission", assignmentSubmissionSchema);
