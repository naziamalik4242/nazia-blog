import type { Blog } from "@prisma/client";
import type { Locale } from "@/lib/locale";

export type LocalizedBlog = {
  title: string;
  excerpt: string | null;
  content: string;
};

export function localizeBlog(blog: Blog, locale: Locale): LocalizedBlog {
  if (locale === "ur") {
    return {
      title: blog.titleUr?.trim() || blog.title,
      excerpt: blog.excerptUr?.trim() || blog.excerpt,
      content: blog.contentUr?.trim() || blog.content,
    };
  }
  return {
    title: blog.title,
    excerpt: blog.excerpt,
    content: blog.content,
  };
}
