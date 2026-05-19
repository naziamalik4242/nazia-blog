import prisma from "@/lib/prisma";
import BlogForm from "@/components/BlogForm";
import AdminLogout from "@/components/AdminLogout";
import Link from "next/link";

type AdminPostRow = {
  id: string;
  title: string;
  slug: string;
  category: string;
};

export default async function AdminPage() {
  const posts = (await prisma.blog.findMany({
    orderBy: { createdAt: "desc" },
  })) as unknown as AdminPostRow[];

  return (
    <div className="max-w-7xl mx-auto px-6 py-16">
      <div className="mb-12 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-gold mb-2">
            Write
          </p>
          <h1 className="font-serif text-4xl">Create & Manage Posts</h1>
          <p className="text-muted text-sm mt-2">
            Publish new fashion articles or view existing posts.
          </p>
        </div>
        <AdminLogout />
      </div>

      <div className="grid lg:grid-cols-2 gap-12">
        <BlogForm />
        
        <div>
          <h2 className="font-serif text-2xl mb-6">Published Posts</h2>
          {posts.length === 0 ? (
            <p className="text-muted">No posts yet. Create your first one!</p>
          ) : (
            <ul className="space-y-4">
              {posts.map((post: AdminPostRow) => (
                <li
                  key={post.id}
                  className="flex items-start justify-between gap-4 p-4 bg-white border border-blush/50 rounded-sm"
                >
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gold">
                      {post.category}
                    </span>
                    <p className="font-medium mt-1">{post.title}</p>
                  </div>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="text-xs uppercase tracking-widest text-muted hover:text-gold shrink-0"
                  >
                    View
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}