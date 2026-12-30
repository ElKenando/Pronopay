import { NextRequest, NextResponse } from "next/server";
import { generateNonce, buildCSP, securityHeaders, hstsHeader } from "@/lib/security";

export function middleware(req: NextRequest) {
  const nonce = generateNonce();
  const isProduction = process.env.NODE_ENV === "production";

  const response = NextResponse.next();

  // CSP incluant le nonce
  response.headers.set("Content-Security-Policy", buildCSP(nonce));

  // Headers de sécurité complémentaires
  Object.entries(securityHeaders(nonce)).forEach(([key, value]) => {
    response.headers.set(key, value);
  });
  Object.entries(hstsHeader(isProduction)).forEach(([key, value]) => {
    response.headers.set(key, value);
  });

  // CSRF token cookie pour les formulaires
  if (!req.cookies.has("pronopay_csrf")) {
    response.cookies.set("pronopay_csrf", generateNonce(24), {
      httpOnly: false,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*$).*)"],
};
