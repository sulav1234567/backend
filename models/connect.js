var mongoose = require("mongoose");

let connectDB = async()=>{
    try{
       await mongoose.connect(process.env.MongoDB_URI)
       console.log("database connected successfully")
    }
    catch(err){
        console.log(`Connecting Database Error: ${err.message}`);
        process.exit(1)
    }
}
module.exports = connectDB