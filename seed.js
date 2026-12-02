import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import dotenv from "dotenv";
import User from "./models/User.js";
dotenv.config();
await mongoose.connect(process.env.MONGO_URI);
const email = "admin@example.com";
if (!(await User.findOne({email}))) {
  await User.create({name:"Demo Administrator",email,password:await bcrypt.hash("Admin123!",10),role:"Admin"});
  console.log("Demo admin created.");
} else console.log("Demo admin already exists.");
await mongoose.disconnect();
