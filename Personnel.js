import mongoose from "mongoose";
const schema = new mongoose.Schema({
  serviceId: { type: String, required: true, unique: true },
  fullName: { type: String, required: true },
  unit: { type: String, required: true },
  role: String,
  active: { type: Boolean, default: true }
}, { timestamps: true });
export default mongoose.model("Personnel", schema);
