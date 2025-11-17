import { type NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/src/lib/mongodb";
import Admin from "@/src/lib/models/Admin";

export async function POST(request: NextRequest) {
  try {
    await connectToDatabase();

    const { username, email, password, registrationKey } = await request.json();

    // Check registration key (security measure)
    if (registrationKey !== process.env.ADMIN_REGISTRATION_KEY) {
      return NextResponse.json(
        { error: "Invalid registration key" },
        { status: 403 }
      );
    }

    if (!username || !email || !password) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    if (password.length < 6) {
      return NextResponse.json(
        { error: "Password must be at least 6 characters" },
        { status: 400 }
      );
    }

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({
      $or: [{ username: username }, { email: email }],
    });

    if (existingAdmin) {
      return NextResponse.json(
        { error: "Admin with this username or email already exists" },
        { status: 409 }
      );
    }

    // Create new admin
    const admin = new Admin({
      username,
      email,
      password,
      role: "admin",
    });

    await admin.save();

    return NextResponse.json({
      success: true,
      message: "Admin registered successfully",
      admin: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
