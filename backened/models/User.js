import mongoose from "mongoose";
import bcrypt from "bcrypt";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    profileImage: {
      data: { type: String },
      contentType: { type: String }
    },
    preferences: {
      notifications: { type: Boolean, default: true },
      units: { type: String, enum: ["metric", "imperial"], default: "metric" },
      theme: { type: String, enum: ["light", "dark"], default: "light" }
    }
  },
  { timestamps: true }
);


userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});


userSchema.methods.comparePassword = function (candidate) {
  return bcrypt.compare(candidate, this.password);
};


const User = mongoose.model("User", userSchema);
export default User;
