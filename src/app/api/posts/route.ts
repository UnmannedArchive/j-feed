import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await auth();
    const { searchParams } = new URL(req.url);
    const filter = searchParams.get("filter") || "latest";

    const isAdmin =
      session?.user?.role === "admin" ||
      session?.user?.email === process.env.ADMIN_EMAIL;

    const where = isAdmin ? {} : { published: true };

    const orderBy =
      filter === "top"
        ? { likes: { _count: "desc" as const } }
        : { createdAt: "desc" as const };

    const posts = await prisma.post.findMany({
      where,
      orderBy,
      include: {
        author: { select: { id: true, name: true, image: true, role: true } },
        likes: { select: { id: true, userId: true } },
        _count: { select: { comments: true, likes: true } },
      },
    });

    return NextResponse.json(posts);
  } catch (error) {
    console.error("GET /api/posts error:", error);
    return NextResponse.json(
      { error: "Failed to fetch posts" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const isAdmin =
      session.user.role === "admin" ||
      session.user.email === process.env.ADMIN_EMAIL;
    if (!isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { content, tags, published } = await req.json();
    if (!content?.trim()) {
      return NextResponse.json(
        { error: "Content is required" },
        { status: 400 }
      );
    }

    const post = await prisma.post.create({
      data: {
        content,
        tags: tags || "",
        published: published ?? true,
        authorId: session.user.id,
      },
      include: {
        author: { select: { id: true, name: true, image: true, role: true } },
        likes: { select: { id: true, userId: true } },
        _count: { select: { comments: true, likes: true } },
      },
    });

    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error("POST /api/posts error:", error);
    return NextResponse.json(
      { error: "Failed to create post" },
      { status: 500 }
    );
  }
}
