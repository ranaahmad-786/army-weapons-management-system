import mongoose from "mongoose";
const schema = new mongoose.Schema({
  equipment: { type: mongoose.Schema.Types.ObjectId, ref: "Equipment", required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ["Open","In Progress","Completed"], default: "Open" },
  loggedAt: { type: Date, default: Date.now }
}, { timestamps: true });
export default mongoose.model("Maintenance", schema);
