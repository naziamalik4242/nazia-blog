import { cookies } from "next/headers";

export type Locale = "en" | "ur";

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies();
  const value = cookieStore.get("locale")?.value;
  return value === "ur" ? "ur" : "en";
}
