import { connectDB } from "@/lib/mongodb";
import Product from "@/lib/product";

export async function GET() {
  await connectDB();
  const products = await Product.find();
  return Response.json(products);
}

export async function POST(request) {
  const body = await request.json();
  await connectDB();

  const product = await Product.create(body);

  return Response.json(product);
}
