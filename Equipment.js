import mongoose from "mongoose";
const schema = new mongoose.Schema({
  assetCode: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  category: { type: String, required: true },
  model: String,
  serialNumber: { type: String, required: true, unique: true },
  condition: { type: String, enum: ["Serviceable","Under Maintenance","Retired"], default: "Serviceable" },
  status: { type: String, enum: ["Available","Allocated","Under Maintenance"], default: "Available" },
  notes: String
}, { timestamps: true });
export default mongoose.model("Equipment", schema);
