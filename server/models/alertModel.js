import mongoose from "mongoose";

const alertSchema = new mongoose.Schema({
  panelId: String,
  message: String,
  severity: { type: String, enum: ["low", "medium", "high"], default: "medium" },
  resolved: { type: Boolean, default: false },
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model("Alert", alertSchema);
