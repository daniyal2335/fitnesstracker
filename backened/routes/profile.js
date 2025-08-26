import express from "express";
import verifyToken from "../utils/verifyToken.js";
import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/User.js";

const router = express.Router();


router.put(
  "/update",
  verifyToken,
  asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const { name, username, email, profileImage, preferences } = req.body;

    const updatedUser = await User.findByIdAndUpdate(
      userId,
      { name, username, email, profileImage, preferences },
      { new: true, runValidators: true, select: "-password" }
    );

    if (!updatedUser) return res.status(404).json({ error: "User not found" });

    res.json({ message: "Profile updated", user: updatedUser });
  })
);

export default router;
