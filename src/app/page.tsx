import prisma from "@/lib/prisma";
import BlogCard from "@/components/BlogCard";
import Link from "next/link";

const CATEGORIES = ["Trends", "Style", "Beauty", "Lifestyle", "Seasonal"];

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const activeCategory =
    category && CATEGORIES.includes(category) ? category : undefined;

  const posts = await prisma.blog.findMany({
    where: activeCategory ? { category: activeCategory } : undefined,
    orderBy: { createdAt: "desc" },
  });

  const [featured, ...rest] = posts;

  return (
    <>
      <section className="hero-gradient border-b border-blush/50">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center">
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
            Fashion · Beauty · Lifestyle
          </p>
          <h1 className="font-serif text-5xl md:text-7xl leading-tight mb-6 max-w-4xl mx-auto">
            Where Style Meets Story
          </h1>
          <p className="text-muted text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Curated trends, wardrobe wisdom, and beauty rituals from Nazia
            Malik — your guide to dressing with confidence and intention.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 py-16">
        {activeCategory && (
          <div className="mb-10 flex items-center justify-between">
            <h2 className="font-serif text-3xl">
              {activeCategory}{" "}
              <span className="text-muted font-sans text-lg">
                ({posts.length} {posts.length === 1 ? "post" : "posts"})
              </span>
            </h2>
            <Link
              href="/"
              className="text-sm uppercase tracking-widest text-gold hover:text-charcoal transition-colors"
            >
              View All
            </Link>
          </div>
        )}

        {!activeCategory && (
          <p className="text-xs uppercase tracking-[0.25em] text-gold mb-8 text-center">
            Latest Stories
          </p>
        )}

        {posts.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-serif text-2xl mb-4">No posts yet</p>
            <p className="text-muted mb-8">
              Be the first to share your fashion story.
            </p>
            <Link
              href="/admin"
              className="inline-block bg-charcoal text-cream px-8 py-3 text-sm uppercase tracking-widest hover:bg-gold transition-colors"
            >
              Write a Post
            </Link>
          </div>
        ) : (
          <div className="space-y-12">
            {!activeCategory && featured && (
              <BlogCard
                featured
                title={featured.title}
                slug={featured.slug}
                excerpt={featured.excerpt}
                category={featured.category}
                imageUrl={featured.imageUrl}
                createdAt={featured.createdAt}
              />
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {(activeCategory ? posts : rest).map((post) => (
                <BlogCard
                  key={post.id}
                  title={post.title}
                  slug={post.slug}
                  excerpt={post.excerpt}
                  category={post.category}
                  imageUrl={post.imageUrl}
                  createdAt={post.createdAt}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
