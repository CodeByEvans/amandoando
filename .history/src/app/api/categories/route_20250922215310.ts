import { type NextRequest, NextResponse } from "next/server";
import connectDB from "@/src/lib/mongodb";
import Category from "@/src/lib/Category";
import mongoose from "mongoose";

export async function GET() {
  try {
    await connectDB();

    console.log("Modelos registrados:", Object.keys(mongoose.models));
    console.log("¿Tag registrado?", !!mongoose.models.Tag);
    console.log("¿Category registrado?", !!mongoose.models.Category);

    const categories = await Category.find({})
      .populate("tags")
      .sort({ order: 1 });

    console.log(categories);
    return NextResponse.json(categories);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return NextResponse.json(
      { error: "Error fetching categories" },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await connectDB();

    const body = await request.json();
    const { name, description, tags } = body;

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .replace(/-+/g, "-")
      .trim();

    const category = new Category({
      name,
      slug,
      description,
      tags: tags || [],
    });

    await category.save();

    return NextResponse.json(category, { status: 201 });
  } catch (error) {
    console.error("Error creating category:", error);
    return NextResponse.json(
      { error: "Error creating category" },
      { status: 500 }
    );
  }
}
