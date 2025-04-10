import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  fullname:{
    type:String,
    required:true
  },
  email:{
    type:String,
    required:true,
    unique:true  // so that there one acc.with particular emil address
  },
  phoneNumber:{
    type:Number,
    required:true
  },
  password:{
    type:String,
    required:true
  },
  role:{
    type:String,
    enum:['student','recruiter'],  // when u have options to choose
    required:true
  },
  profile:{
    bio:{type:String},
    skills:[{type:String}],   // array
    resume:{type:String},  //URL to resume file
    resumeOriginalName:{type:String},
    company:{type:mongoose.Schema.Types.ObjectId,ref:'Company'}, 
    profilePhoto:{
        type:String,
        default:""
    }
  },
},{timestamps:true});
export const User = mongoose.model('User',userSchema);