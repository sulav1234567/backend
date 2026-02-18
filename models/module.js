var mongoose = require("mongoose");

let moduleSchema = new mongoose.Schema({
  title:{
    type:String,
    required:true
  },
  discription:{
    type:String,
    default:"N/A"
  },
  lessons:[{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Lesson"
  }],
  Course:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"Course"
  },
  createdBy:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User"
  },
  
},
{timestamps:true});

module.exports = mongoose.model("Module", moduleSchema);
