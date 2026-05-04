import Razorpay from "razorpay";

export async function POST(req) {
  try {
    const { items } = await req.json();

    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * (item.qty || 1),
      0
    );

    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.create({
      amount: totalAmount * 100,
      currency: "INR",
    });

    return Response.json({ order, totalAmount });
  } catch (err) {
    console.log(err);
    return new Response("Error", { status: 500 });
  }
}