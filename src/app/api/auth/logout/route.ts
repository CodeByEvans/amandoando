import { NextResponse } from "next/server";

export async function POST() {
  const response = NextResponse.json({ success: true });

  // Limpiar la cookie
  response.cookies.set("admin-token", "", {
    httpOnly: true,
    expires: new Date(0),
  });

  return response;
}
