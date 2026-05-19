import Image from "next/image";
import Link from "next/link";

interface BlogCardProps {
  title: string;
  slug: string;
  excerpt?: string | null;
  category: string;
  imageUrl?: string | null;
  createdAt: Date;
  featured?: boolean;
}

export default function BlogCard({
  title,
  slug,
  excerpt,
  category,
  imageUrl,
  createdAt,
  featured = false,
}: BlogCardProps) {
  const date = new Intl.DateTimeFormat("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(createdAt));

  const image =
    imageUrl ??
    "https://images.unsplash.com/photo-1483985988353-763728e8195d?w=800&q=80";

  if (featured) {
    return (
      <Link
        href={`/blog/${slug}`}
        className="group block card-hover rounded-sm overflow-hidden bg-white border border-blush/40"
      >
        <div className="grid md:grid-cols-2 gap-0">
          <div className="relative aspect-4/5 md:aspect-auto md:min-h-[420px]">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <span className="text-xs uppercase tracking-widest text-gold mb-3">
              {category} · Featured
            </span>
            <h2 className="font-serif text-3xl md:text-4xl leading-tight mb-4 group-hover:text-gold transition-colors">
              {title}
            </h2>
            {excerpt && (
              <p className="text-muted leading-relaxed mb-6 line-clamp-3">
                {excerpt}
              </p>
            )}
            <span className="text-sm text-muted">{date}</span>
            <span className="mt-6 text-sm uppercase tracking-widest text-charcoal group-hover:text-gold transition-colors">
              Read Article →
            </span>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/blog/${slug}`}
      className="group block card-hover rounded-sm overflow-hidden bg-white border border-blush/40"
    >
      <div className="relative aspect-3/4">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      </div>
      <div className="p-6">
        <span className="text-xs uppercase tracking-widest text-gold">
          {category}
        </span>
        <h2 className="font-serif text-xl mt-2 mb-2 leading-snug group-hover:text-gold transition-colors line-clamp-2">
          {title}
        </h2>
        {excerpt && (
          <p className="text-sm text-muted line-clamp-2 mb-3">{excerpt}</p>
        )}
        <span className="text-xs text-muted">{date}</span>
      </div>
    </Link>
  );
}

