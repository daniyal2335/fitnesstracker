import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    orderId: { type: String, required: true },
    customerName: { type: String, required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["Completed", "Pending", "Cancelled"], default: "Pending" },
    date: { type: Date, default: Date.now }
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
