import { NextResponse } from "next/server";
import { ADMIN_SESSION_COOKIE, clearAdminSession } from "@/lib/auth";

export async function POST(request: Request) {
  await clearAdminSession();
  const response = NextResponse.json({ success: true });
  const isHttps =
    request.headers.get("x-forwarded-proto") === "https" ||
    request.url.startsWith("https://");
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    sameSite: "lax",
    secure: isHttps,
    path: "/",
    maxAge: 0,
  });
  return response;
}
