import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Keeps the staff session fresh. It only refreshes tokens — authorization
 * (is this person in cisco_staff?) happens in the pages and Route Handlers,
 * never here.
 */
export async function proxy(request: NextRequest) {
  // Phones often capitalize what's typed ("Gift01"); the page is /gift01.
  const path = request.nextUrl.pathname;
  if (/^\/(gift0?1|perspective)\/?$/i.test(path)) {
    if (path === path.toLowerCase()) return NextResponse.next(); // next.config.ts handles these
    const to = request.nextUrl.clone();
    to.pathname = "/gift01";
    return NextResponse.redirect(to, 307);
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  let response = NextResponse.next({ request });
  if (!url || !anonKey) return response;

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(toSet) {
        for (const { name, value } of toSet) request.cookies.set(name, value);
        response = NextResponse.next({ request });
        for (const { name, value, options } of toSet) response.cookies.set(name, value, options);
      },
    },
  });
  await supabase.auth.getUser();
  return response;
}

export const config = {
  matcher: ["/staff/:path*", "/api/staff/:path*", "/((?:[Gg][Ii][Ff][Tt]0?1|[Pp][Ee][Rr][Ss][Pp][Ee][Cc][Tt][Ii][Vv][Ee])/?)"],
};
