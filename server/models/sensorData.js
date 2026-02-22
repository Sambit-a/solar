import mongoose from "mongoose";

const sensorDataSchema = new mongoose.Schema({
  panelId: String,
  timestamp: { type: Date, default: Date.now },
  voltage: Number,
  current: Number,
  irradiance: Number,
  temperature: Number,
  powerOutput: Number,
  efficiency: Number,
});

export default mongoose.model("SensorData", sensorDataSchema);
