import mongoose from "mongoose";

const predictionSchema = new mongoose.Schema({
  panelId: String,
  timestamp: { type: Date, default: Date.now },
  predictedEfficiency: Number,
  actualEfficiency: Number,
  efficiencyDrop: Number,
  cause: String,
  recommendation: String,
});

export default mongoose.model("Prediction", predictionSchema);
