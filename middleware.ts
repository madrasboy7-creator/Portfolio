import { NextResponse, type NextRequest } from "next/server";
import { updateSession } from "@/lib/supabase/middleware";

const ADMIN_ROUTES = [
  "/dashboard",
  "/profile",
  "/projects",
  "/skills",
  "/experience",
  "/education",
  "/achievements",
  "/resume",
  "/messages",
  "/social-links",
  "/website-settings",
  "/activity-logs",
];

export async function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const host = request.headers.get("host") || "";
  const normalizedHost = host.split(":")[0].toLowerCase();

  // 1. Ignore static files, Next internals, and health check
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/health") ||
    pathname.startsWith("/favicon.ico") ||
    pathname.match(/\.(png|jpg|jpeg|svg|webp|gif|css|js|woff|woff2|ttf|pdf)$/)
  ) {
    return NextResponse.next();
  }

  // 2. Identify domains
  const configuredAdminDomain = (process.env.ADMIN_DOMAIN || "").toLowerCase().split(":")[0];
  const configuredPublicDomain = (process.env.PORTFOLIO_DOMAIN || "").toLowerCase().split(":")[0];

  // Admin hostname detection: matches env, starts with admin., or in dev has ?app=admin or x-app: admin header
  const isDev = process.env.NODE_ENV !== "production";
  const devAppParam = request.nextUrl.searchParams.get("app");
  const devAppHeader = request.headers.get("x-app");

  const isAdminHost =
    (configuredAdminDomain && normalizedHost === configuredAdminDomain) ||
    normalizedHost.startsWith("admin.") ||
    (isDev && (devAppParam === "admin" || devAppHeader === "admin"));

  // 3. Update Supabase Auth Session
  const { response, user } = await updateSession(request);

  // Authenticated check (Supabase user session or local dev preview session)
  const isDevSession = isDev && request.cookies.get("dev_admin_session")?.value === "true";
  const isAuthenticated = !!user || isDevSession;

  // Security Headers
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");

  // =========================================================================
  // SCENARIO A: REQUEST RECEIVED ON ADMIN DOMAIN (e.g. admin.yourdomain.com)
  // =========================================================================
  if (isAdminHost) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");

    // Case A1: Root path "/" on admin domain -> redirect to /dashboard or /login
    if (pathname === "/") {
      const target = isAuthenticated ? "/dashboard" : "/login";
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = `/admin${target}`;
      return NextResponse.rewrite(rewriteUrl, { headers: response.headers });
    }

    // Case A2: Explicit "/admin" prefix typed into admin domain -> strip it for clean URLs
    if (pathname.startsWith("/admin")) {
      const cleanPath = pathname.replace(/^\/admin/, "") || "/dashboard";
      const redirectUrl = request.nextUrl.clone();
      redirectUrl.pathname = cleanPath;
      return NextResponse.redirect(redirectUrl);
    }

    // Case A3: Admin Login page "/login"
    if (pathname === "/login") {
      if (isAuthenticated) {
        // Authenticated admin already, redirect to /dashboard
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = "/dashboard";
        return NextResponse.redirect(redirectUrl);
      }
      // Rewrite clean /login -> internal /admin/login
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = "/admin/login";
      return NextResponse.rewrite(rewriteUrl, { headers: response.headers });
    }

    // Case A4: Clean admin module URLs (/dashboard, /projects, /skills, etc.)
    const isAdminModule = ADMIN_ROUTES.some((route) => pathname === route || pathname.startsWith(`${route}/`));
    if (isAdminModule) {
      if (!isAuthenticated) {
        // Not authenticated -> redirect to /login
        const redirectUrl = request.nextUrl.clone();
        redirectUrl.pathname = "/login";
        return NextResponse.redirect(redirectUrl);
      }
      // Rewrite clean URL e.g. /projects -> internal /admin/projects
      const rewriteUrl = request.nextUrl.clone();
      rewriteUrl.pathname = `/admin${pathname}`;
      return NextResponse.rewrite(rewriteUrl, { headers: response.headers });
    }

    // Case A5: Public-only paths requested on admin domain (e.g., /about)
    const isPublicOnly = ["/about", "/contact"].includes(pathname);
    if (isPublicOnly) {
      const publicUrl = process.env.NEXT_PUBLIC_PORTFOLIO_URL || `http://${configuredPublicDomain || "localhost:3000"}`;
      return NextResponse.redirect(new URL(pathname, publicUrl));
    }

    return response;
  }

  // =========================================================================
  // SCENARIO B: REQUEST RECEIVED ON PUBLIC PORTFOLIO DOMAIN
  // =========================================================================
  
  // Case B1: Visitor attempts to access /admin, /dashboard, or /login on the public domain
  if (
    pathname.startsWith("/admin") ||
    pathname.startsWith("/dashboard") ||
    pathname === "/login"
  ) {
    const adminUrl =
      process.env.NEXT_PUBLIC_ADMIN_URL ||
      (isDev ? `http://admin.localhost:${request.nextUrl.port || 3000}` : `https://${configuredAdminDomain || "admin.yourdomain.com"}`);

    return NextResponse.redirect(new URL("/login", adminUrl));
  }

  // Allow standard public portfolio page rendering
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!_next/static|_next/image|favicon.ico).*)",
  ],
};

