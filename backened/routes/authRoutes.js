import express from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import verifyToken from "../utils/verifyToken.js";
import asyncHandler from "../middleware/asyncHandler.js";
import fs from "fs";
import path from "path";
const router = express.Router();


router.post(
  "/register",
  asyncHandler(async (req, res) => {
    const { username, password, name, email, profileImage, preferences } = req.body;

    const exists = await User.findOne({ $or: [{ email }, { username }] });
    if (exists) {
      return res.status(400).json({ error: "User already exists" });
    }

    const user = await User.create({
      username,
      password,
      name,
      email,
      profileImage,
      preferences,
    });

    res.status(201).json({ id: user._id });
  })
);

// 🔹 Login

router.post("/login", asyncHandler(async (req, res) => {
  const { email, password } = req.body;

 
  const user = await User.findOne({ email });
  if (!user) return res.status(400).json({ error: "Invalid credentials" });

  const ok = await user.comparePassword(password);
  if (!ok) return res.status(400).json({ error: "Invalid credentials" });

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1d" });

  res.json({
    token,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
    },
  });
}));


export default router;
