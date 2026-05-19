import prisma from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

function formatContent(content: string) {
  return content.split("\n\n").map((block, i) => {
    const trimmed = block.trim();
    if (!trimmed) return null;

    if (trimmed.startsWith("**") && trimmed.endsWith("**")) {
      return (
        <h3 key={i} className="font-serif text-xl text-charcoal mt-8 mb-3">
          {trimmed.replace(/\*\*/g, "")}
        </h3>
      );
    }

    if (trimmed.includes("\n") && trimmed.split("\n").every((l) => l.match(/^\d+\./))) {
      const items = trimmed.split("\n").map((l) => l.replace(/^\d+\.\s*/, "").replace(/\*\*/g, ""));
      return (
        <ol key={i} className="list-decimal list-inside space-y-2 my-4 text-muted">
          {items.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ol>
      );
    }

    if (trimmed.startsWith("- ")) {
      const items = trimmed.split("\n").map((l) => l.replace(/^-\s*/, "").replace(/\*\*/g, ""));
      return (
        <ul key={i} className="list-disc list-inside space-y-2 my-4 text-muted">
          {items.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={i} className="prose-fashion">
        {trimmed.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
          part.startsWith("**") ? (
            <strong key={j}>{part.replace(/\*\*/g, "")}</strong>
          ) : (
            part
          )
        )}
      </p>
    );
  });
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await prisma.blog.findUnique({ where: { slug } });

  if (!blog) notFound();

  const date = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(blog.createdAt));

  const image =
    blog.imageUrl ??
    "https://images.unsplash.com/photo-1483985988353-763728e8195d?w=1200&q=80";

  return (
    <article>
      <div className="relative h-[50vh] min-h-[360px] max-h-[560px]">
        <Image
          src={image}
          alt={blog.title}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-charcoal/70 via-charcoal/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 max-w-4xl mx-auto px-6 pb-12 text-cream">
          <span className="text-xs uppercase tracking-widest text-gold">
            {blog.category}
          </span>
          <h1 className="font-serif text-4xl md:text-5xl mt-3 leading-tight">
            {blog.title}
          </h1>
          <p className="mt-4 text-cream/80 text-sm">
            By {blog.author} · {date}
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-14">
        {blog.excerpt && (
          <p className="font-serif text-xl text-charcoal/80 leading-relaxed mb-10 pb-10 border-b border-blush">
            {blog.excerpt}
          </p>
        )}
        <div className="prose-fashion">{formatContent(blog.content)}</div>
        <div className="mt-16 pt-8 border-t border-blush flex justify-between items-center">
          <Link
            href="/"
            className="text-sm uppercase tracking-widest text-gold hover:text-charcoal transition-colors"
          >
            ← All Posts
          </Link>
        </div>
      </div>
    </article>
  );
}
