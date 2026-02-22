import mongoose from "mongoose";

const solarPanelSchema = new mongoose.Schema({
  panelId: { type: String, unique: true },
  location: { latitude: Number, longitude: Number },
  capacityKW: Number,
  areaSqM: Number,
  status: { type: String, enum: ["active", "maintenance"], default: "active" },
});

export default mongoose.model("SolarPanel", solarPanelSchema);
