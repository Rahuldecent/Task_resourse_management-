const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true
    },
   email:{
    type:String,
    required:true,
    unique:true,
    trim:true
   } ,
   password:{
    type:String,
    required:true
   },
   status:{
    type:String,
    default:"active"
   },
   isAdmin:{
    type:Boolean,
    default:false
   }
},{timestamps:true})

module.exports = mongoose.model("User", userSchema);