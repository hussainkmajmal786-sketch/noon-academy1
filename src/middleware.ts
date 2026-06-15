import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const SESSION_COOKIE = "nvms_session";
const secret = new TextEncoder().encode(
  process.env.JWT_SECRET ?? "dev-insecure-secret-change-me-please-32chars"
);

// route prefix -> allowed role
const ROLE_GUARDS: Record<string, string> = {
  "/dashboard/student": "STUDENT",
  "/dashboard/teacher": "TEACHER",
  "/dashboard/parent": "PARENT",
  "/dashboard/admin": "ADMIN",
};

async function getRole(req: NextRequest): Promise<string | null> {
  const token = req.cookies.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret);
    return (payload.role as string) ?? null;
  } catch {
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const guard = Object.entries(ROLE_GUARDS).find(([prefix]) =>
    pathname.startsWith(prefix)
  );

  // any /dashboard route requires auth
  if (pathname.startsWith("/dashboard")) {
    const role = await getRole(req);
    if (!role) {
      const url = req.nextUrl.clone();
      url.pathname = "/login";
      url.searchParams.set("next", pathname);
      return NextResponse.redirect(url);
    }
    // role-specific guard
    if (guard && role !== guard[1]) {
      const url = req.nextUrl.clone();
      url.pathname = `/dashboard/${role.toLowerCase()}`;
      return NextResponse.redirect(url);
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
