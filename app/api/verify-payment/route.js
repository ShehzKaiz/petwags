import crypto from "crypto";
import { connectDB } from "@/lib/mongodb";
import Order from "@/lib/order";

export async function POST(req) {
  try {
    const body = await req.json();

    console.log("BODY RECEIVED:", body);

    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      items,
      amount,
    } = body;

    const sign = razorpay_order_id + "|" + razorpay_payment_id;

    const expectedSign = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(sign)
      .digest("hex");

    if (expectedSign !== razorpay_signature) {
      return new Response("Invalid signature", { status: 400 });
    }

    await connectDB();

    const order = await Order.create({
      userEmail: "test@example.com",
      items: items || [],
      amount,
      paymentId: razorpay_payment_id,
      orderId: razorpay_order_id,
    });

    console.log("ORDER SAVED:", order);

    return Response.json({ success: true });
  } catch (err) {
    console.log("VERIFY ERROR:", err);
    return new Response("Error", { status: 500 });
  }
}