var mongoose = require("mongoose");

let courseSchema = new mongoose.Schema({
  title:{
    type:String,
    required:true
  },
  discription:{
    type:String,
    default:"N/A"
  },
  image:{
    url:String,
    ext:String,
    name:String
  },
  modules:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Module"
  }],
  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  category:{
    type:String,
    required:true
  },
  settings:{
    allowEnrollment:{
        type:Boolean,
        default:false
    },
    enableDiscussion:{
        type:Boolean,
        default:false
    },
    enableCertification:{
         type:Boolean,
        default:false
    }
    

  },

  price:{
        type:Number,
        default:0
    },
    instructor:{
      type:String,
      required:true
    },
    startingDate:{
      type:Date,
      required:true
    },
    level:{
      type:String,
      required:true
    },
    discount:{
      type:Number,
      required:true
    }

},
{timestamps:true});

module.exports = mongoose.model("Course", courseSchema);
