import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  const sessionCartId = request.cookies.get("sessionCartId")?.value;

  // Only set cookie if missing
  if (!sessionCartId) {
    const newId = crypto.randomUUID();

    response.cookies.set({
      name: "sessionCartId",
      value: newId,
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 30,
    });
  }

  return response;
}

export const config = {
  // Run middleware on all paths
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};