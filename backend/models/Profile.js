import mongoose from "mongoose";

const ProfileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  name: String,
  dob: Date,
  gender: { type: String, enum: ["male","female","other"], default: "other" },
  heightCm: Number,
  weightKg: Number,
  activityLevel: { type: String, enum: ["sedentary","light","moderate","active"], default: "moderate" },
  calorieTarget: Number,
  dietType: String,
  allergies: [String],
  medicalConditions: [String],
  goals: String,
  macros: { protein: Number, carbs: Number, fats: Number },
  preferredMeals: [{ name: String, time: String }],
  devices: [{ id: String, type: String, platform: String }],
  autoSyncEnabled: { type: Boolean, default: false },
  lastSyncedAt: Date
}, { timestamps: true });

export default mongoose.model("Profile", ProfileSchema);
