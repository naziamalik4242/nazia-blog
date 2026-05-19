"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function LoginForm({
  labels,
}: {
  labels: {
    loginTitle: string;
    loginSubtitle: string;
    password: string;
    signIn: string;
    signingIn: string;
    invalidPassword: string;
  };
}) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });

    if (!res.ok) {
      setError(labels.invalidPassword);
      setLoading(false);
      return;
    }

    const from = searchParams.get("from") || "/admin";
    router.push(from);
    router.refresh();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white border border-blush/50 p-8 md:p-10 rounded-sm space-y-6"
    >
      <header className="text-center mb-2">
        <h1 className="font-serif text-3xl mb-2">{labels.loginTitle}</h1>
        <p className="text-muted text-sm">{labels.loginSubtitle}</p>
      </header>

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-sm">
          {error}
        </p>
      )}

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">
          {labels.password}
        </label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold"
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-charcoal text-cream py-3 text-sm uppercase tracking-widest hover:bg-gold transition-colors disabled:opacity-50"
      >
        {loading ? labels.signingIn : labels.signIn}
      </button>
    </form>
  );
}
