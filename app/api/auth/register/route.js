import { connectDB } from "@/lib/mongodb";
import User from "@/lib/user";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await connectDB();

    const { name, email, password } = await req.json();

    const userExists = await User.findOne({ email });
    if (userExists)
      return new Response("User already exists", { status: 400 });

    const hashed = await bcrypt.hash(password, 10);

    await User.create({ name, email, password: hashed });

    return new Response("User registered", { status: 201 });
  } catch (e) {
    console.error(e);
    return new Response("Error", { status: 500 });
  }
}
