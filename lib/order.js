import mongoose from "mongoose";

const OrderSchema = new mongoose.Schema({
  userEmail: String,
  items: Array,
  amount: Number,
  paymentId: String,
  orderId: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Order ||
  mongoose.model("Order", OrderSchema);