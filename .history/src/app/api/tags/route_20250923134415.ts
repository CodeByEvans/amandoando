import connectDB from "@/src/lib/mongodb";
import Tag from "@/src/lib/models/Tag";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();

    const tags = await Tag.find({});
    return NextResponse.json(tags);
  } catch (error) {
    console.error("Error fetching tags:", error);
    return NextResponse.json({ error: "Error fetching tags" }, { status: 500 });
  }
}
