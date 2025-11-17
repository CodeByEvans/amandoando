import { type NextRequest, NextResponse } from "next/server";

import Admin from "@/src/lib/models/Admin";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("admin-token")?.value;

    if (!token) {
      return NextResponse.json({ error: "No authenticated" }, { status: 401 });
    }

    const admin = await Admin.verifyAdminToken(token);

    return NextResponse.json({
      admin: {
        id: admin._id,
        username: admin.username,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    return NextResponse.json({ error: "Invalid token" }, { status: 401 });
  }
}
