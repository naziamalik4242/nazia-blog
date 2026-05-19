"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { slugify } from "@/lib/slug";

const CATEGORIES = ["Trends", "Style", "Beauty", "Lifestyle", "Seasonal"];

export default function BlogForm() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Style");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          excerpt,
          content,
          category,
          imageUrl: imageUrl || undefined,
          slug: slugify(title),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to publish");
      }

      setTitle("");
      setExcerpt("");
      setContent("");
      setImageUrl("");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 bg-white border border-blush/50 p-8 rounded-sm"
    >
      <h2 className="font-serif text-2xl mb-2">New Post</h2>

      {error && (
        <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded-sm">
          {error}
        </p>
      )}

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">
          Title
        </label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold"
          placeholder="Your headline..."
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">
          Category
        </label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold"
        >
          {CATEGORIES.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">
          Excerpt
        </label>
        <input
          value={excerpt}
          onChange={(e) => setExcerpt(e.target.value)}
          className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold"
          placeholder="Short summary for cards..."
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">
          Image URL
        </label>
        <input
          value={imageUrl}
          onChange={(e) => setImageUrl(e.target.value)}
          className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold"
          placeholder="https://images.unsplash.com/..."
        />
      </div>

      <div>
        <label className="block text-xs uppercase tracking-widest text-muted mb-2">
          Content
        </label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={10}
          className="w-full border border-blush bg-cream/50 px-4 py-3 rounded-sm focus:outline-none focus:border-gold resize-none"
          placeholder="Write your article... Use **bold** for headings."
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-charcoal text-cream py-3 text-sm uppercase tracking-widest hover:bg-gold transition-colors disabled:opacity-50"
      >
        {loading ? "Publishing..." : "Publish Post"}
      </button>
    </form>
  );
}
