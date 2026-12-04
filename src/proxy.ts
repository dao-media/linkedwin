import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";
import { READ_ONLY_MESSAGE, SANDBOX } from "@/lib/sandbox";

const PUBLIC = [
  "/login",
  "/api/login",
  "/api/health",
  "/api/cron",
  "/api/worker",
  "/api/media/file",
];

function secret() {
  const configured = process.env.APP_PASSWORD?.trim();
  if (!configured) {
    if (
      process.env.NODE_ENV === "production" ||
      process.env.VERCEL === "1"
    ) {
      throw new Error("APP_PASSWORD must be set in production");
    }
    return new TextEncoder().encode("linkedwin".padEnd(32, "0").slice(0, 32));
  }
  return new TextEncoder().encode(configured.padEnd(32, "0").slice(0, 32));
}

/** Clone keeps basePath, which `new URL("/login", …)` would drop. */
function loginUrl(req: NextRequest) {
  const url = req.nextUrl.clone();
  url.pathname = "/login";
  url.search = "";
  return url;
}

export async function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Public demo: no login, reads only. Endpoints that call outside services are off too.
  if (SANDBOX) {
    const readOnly =
      (req.method === "GET" || req.method === "HEAD") &&
      !pathname.startsWith("/api/cron") &&
      !pathname.startsWith("/api/linkedin-mentions");
    return readOnly
      ? NextResponse.next()
      : NextResponse.json({ error: READ_ONLY_MESSAGE }, { status: 403 });
  }
  if (
    PUBLIC.some((p) => pathname === p || pathname.startsWith(`${p}/`)) ||
    pathname.startsWith("/_next") ||
    pathname.startsWith("/favicon")
  ) {
    return NextResponse.next();
  }

  // Cron/worker use bearer secret
  if (pathname.startsWith("/api/cron") || pathname.startsWith("/api/worker")) {
    return NextResponse.next();
  }

  const token = req.cookies.get("linkedwin_session")?.value;
  if (!token) {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(loginUrl(req));
  }

  try {
    await jwtVerify(token, secret());
    return NextResponse.next();
  } catch {
    if (pathname.startsWith("/api/")) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    return NextResponse.redirect(loginUrl(req));
  }
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\.png$).*)"],
};
