import { NextRequest, NextResponse } from "next/server";

const CURRENCY_MAP: Record<string, string> = {
  "en-GB": "GBP",
  "en-AU": "AUD",
  "en-CA": "CAD",
  "de": "EUR",
  "fr": "EUR",
  "es": "EUR",
  "it": "EUR",
  "nl": "EUR",
  "pt": "EUR",
};

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  if (request.cookies.has("preferred_currency")) return response;

  const acceptLang = request.headers.get("accept-language") || "";
  const primary = acceptLang.split(",")[0]?.trim().toLowerCase() || "en-US";

  let currency = "USD";
  for (const [lang, cur] of Object.entries(CURRENCY_MAP)) {
    if (primary.startsWith(lang)) {
      currency = cur;
      break;
    }
  }

  response.cookies.set("preferred_currency", currency, {
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
    sameSite: "lax",
  });

  return response;
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico).*)"],
};
