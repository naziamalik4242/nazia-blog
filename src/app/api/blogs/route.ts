import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import { requireAdminApi } from "@/lib/api-auth";

export async function GET() {
  try {
    const blogs = await prisma.blog.findMany({
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(blogs);
  } catch {
    return NextResponse.json({ error: "Failed to fetch blogs" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const unauthorized = await requireAdminApi();
  if (unauthorized) return unauthorized;

  try {
    const body = await req.json();
    const slug = body.slug || slugify(body.title);

    if (!body.title || !body.content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    const blog = await prisma.blog.create({
      data: {
        title: body.title,
        content: body.content,
        slug,
        excerpt: body.excerpt ?? null,
        category: body.category ?? "Style",
        imageUrl: body.imageUrl ?? null,
        author: body.author ?? "Nazia Malik",
      },
    });
    return NextResponse.json(blog, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create blog. Slug may already exist." },
      { status: 500 }
    );
  }
}
