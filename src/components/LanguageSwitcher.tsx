"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import type { Locale } from "@/lib/locale";

export default function LanguageSwitcher({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const switchLocale = async (next: Locale) => {
    if (next === locale || loading) return;
    setLoading(true);
    await fetch("/api/locale", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ locale: next }),
    });
    router.refresh();
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-1 text-xs uppercase tracking-wider border border-blush rounded-sm overflow-hidden">
      <button
        type="button"
        onClick={() => switchLocale("en")}
        disabled={loading}
        className={`px-3 py-1.5 transition-colors ${
          locale === "en"
            ? "bg-charcoal text-cream"
            : "text-muted hover:text-charcoal"
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => switchLocale("ur")}
        disabled={loading}
        className={`px-3 py-1.5 font-urdu transition-colors ${
          locale === "ur"
            ? "bg-charcoal text-cream"
            : "text-muted hover:text-charcoal"
        }`}
      >
        اردو
      </button>
    </div>
  );
}
