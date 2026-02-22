import mongoose from "mongoose";

const weatherSchema = new mongoose.Schema({
  location: String,
  temperature: Number,
  irradiance: Number,
  humidity: Number,
  condition: String,
  timestamp: { type: Date, default: Date.now },
});

export default mongoose.model("WeatherData", weatherSchema);
