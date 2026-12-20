 import mongoose from "mongoose";

 const userschema = new mongoose.Schema({
  email: {
    type: String, 
    required: true,
    lowercase: true,
    unique: true,
    trim: true
  },

  passwordHash: {
    type: String,
    required: true
  }
 });

 const user = mongoose.model("user", userschema);

 export default user