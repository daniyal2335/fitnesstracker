
import mongoose from "mongoose";

const workoutSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true },
  category: { type: String, enum: ["strength", "cardio", "flexibility", "other"], required: true },
  tags: [String],
  exercises: [{
    name: { type: String, required: true },
    sets: Number,
    reps: Number,
    weight: Number,
    notes: String
  }],
  performedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Workout", workoutSchema);
