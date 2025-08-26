import mongoose from "mongoose";

const mealSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  mealType: { type: String, enum: ["breakfast", "lunch", "dinner", "snack"], required: true },
  foodItems: [{
    name: String,
    quantity: String,
    calories: Number,
    protein: Number,
    carbs: Number,
    fats: Number
  }],
  loggedAt: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = mongoose.model("Meal", mealSchema);
