import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { locale } = await req.json();
    const value = locale === "ur" ? "ur" : "en";
    const res = NextResponse.json({ ok: true, locale: value });
    res.cookies.set("locale", value, {
      path: "/",
      maxAge: 60 * 60 * 24 * 365,
      sameSite: "lax",
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Failed to set locale" }, { status: 500 });
  }
}
