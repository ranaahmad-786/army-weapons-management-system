import mongoose from "mongoose";
const schema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  password: { type: String, required: true },
  role: { type: String, enum: ["Admin","Armoury Officer","Authorized Personnel"], default: "Authorized Personnel" }
}, { timestamps: true });
export default mongoose.model("User", schema);
