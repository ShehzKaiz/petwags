import { connectDB } from "@/lib/mongodb";
import Order from "@/lib/order";

export async function GET() {
  try {
    await connectDB();

    const orders = await Order.find().sort({ createdAt: -1 });

    return Response.json(orders);
  } catch (err) {
    console.log(err);
    return new Response("Error fetching orders", { status: 500 });
  }
}