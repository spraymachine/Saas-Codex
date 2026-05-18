import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET(request: NextRequest) {
  const role = request.url.includes("role=instructor") ? "instructor" : "owner";
  const response = NextResponse.redirect(new URL(role === "instructor" ? "/i" : "/dashboard", request.url));
  response.cookies.set("ssg_demo_role", role, { httpOnly: true, sameSite: "lax", path: "/" });
  return response;
}
