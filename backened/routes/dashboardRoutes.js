import express from "express";
import verifyToken from "../utils/verifyToken.js";
import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/User.js";
import Order from "../models/Order.js";

const router = express.Router();

// Stats + profile
router.get(
  "/stats",
  verifyToken,
  asyncHandler(async (req, res) => {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });

    const orders = await Order.find({ user: userId });

    res.json({
      user,
      stats: {
        totalOrders: orders.length,
        totalSpent: orders.reduce((sum, o) => sum + (o.amount || 0), 0),
        completed: orders.filter(o => o.status === "Completed").length,
        pending: orders.filter(o => o.status === "Pending").length,
        cancelled: orders.filter(o => o.status === "Cancelled").length
      },
      weekly: groupWeekly(orders)
    });
  })
);

// List orders (search, filter, pagination)
router.get(
  "/orders",
  verifyToken,
  asyncHandler(async (req, res) => {
    const userId = req.user.id;
    const { q = "", status = "", page = 1, limit = 10 } = req.query;

    const where = { user: userId };
    if (status) where.status = status;

    if (q) {
      where.$or = [
        { orderId: new RegExp(q, "i") },
        { customerName: new RegExp(q, "i") }
      ];
    }

    const skip = (Number(page) - 1) * Number(limit);
    const [items, total] = await Promise.all([
      Order.find(where).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
      Order.countDocuments(where)
    ]);

    res.json({
      items,
      pagination: { total, page: Number(page), limit: Number(limit) }
    });
  })
);


function groupWeekly(list) {
  const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const counts = Array(7).fill(0);
  list.forEach(o => {
    const day = new Date(o.date || o.createdAt).getDay();
    counts[day]++;
  });
  return days.map((name, i) => ({ name, count: counts[i] }));
}

export default router;
