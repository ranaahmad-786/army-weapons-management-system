import mongoose from "mongoose";
const schema = new mongoose.Schema({
  equipment: { type: mongoose.Schema.Types.ObjectId, ref: "Equipment", required: true },
  personnel: { type: mongoose.Schema.Types.ObjectId, ref: "Personnel", required: true },
  approvedBy: { type: String, required: true },
  approvalReference: { type: String, required: true },
  allocatedAt: { type: Date, default: Date.now },
  returnedAt: Date,
  status: { type: String, enum: ["Allocated","Returned"], default: "Allocated" }
}, { timestamps: true });
export default mongoose.model("Allocation", schema);
