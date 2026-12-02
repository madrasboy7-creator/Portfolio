import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim();
  if (!url || !key) return false;
  if (
    url.includes("placeholder") ||
    url.includes("your-project") ||
    key.includes("placeholder") ||
    key.includes("your-supabase")
  ) {
    return false;
  }
  return url.startsWith("http://") || url.startsWith("https://");
}

function shouldUseSecureCookies(): boolean {
  if (process.env.NODE_ENV !== "production") return false;
  const adminUrl = process.env.NEXT_PUBLIC_ADMIN_URL || "";
  const publicUrl = process.env.NEXT_PUBLIC_PORTFOLIO_URL || "";
  if (adminUrl.startsWith("http://") || publicUrl.startsWith("http://")) {
    return false;
  }
  return true;
}

export async function createClient() {
  const cookieStore = await cookies();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://placeholder.supabase.co";
  const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || "placeholder-key";
  const secure = shouldUseSecureCookies();

  return createServerClient(supabaseUrl, supabaseAnonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: Array<{ name: string; value: string; options?: CookieOptions }>) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, {
              ...options,
              httpOnly: true,
              secure,
              sameSite: "lax",
              path: "/",
            });
          });
        } catch {
          // The `setAll` method was called from a Server Component.
          // This can be ignored when middleware refreshes sessions.
        }
      },
    },
  });
}
