import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    const markets = await prisma.market.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        options: {
          include: {
            bets: true,
            _count: { select: { bets: true } },
          },
        },
        bets: true,
        _count: { select: { bets: true, options: true } },
      },
    });

    return NextResponse.json(markets);
  } catch (error) {
    console.error("GET /api/markets error:", error);
    return NextResponse.json(
      { error: "Failed to fetch markets" },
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

    const { question, description, options, closesAt } = await req.json();

    if (!question?.trim()) {
      return NextResponse.json(
        { error: "Question is required" },
        { status: 400 }
      );
    }
    if (!options || !Array.isArray(options) || options.length < 2) {
      return NextResponse.json(
        { error: "At least 2 options are required" },
        { status: 400 }
      );
    }
    if (!closesAt) {
      return NextResponse.json(
        { error: "closesAt is required" },
        { status: 400 }
      );
    }

    const market = await prisma.market.create({
      data: {
        question,
        description: description || "",
        closesAt: new Date(closesAt),
        options: {
          create: options.map((label: string) => ({ label })),
        },
      },
      include: {
        options: true,
        _count: { select: { bets: true, options: true } },
      },
    });

    const users = await prisma.user.findMany({
      where: { id: { not: session.user.id } },
      select: { id: true },
    });

    if (users.length > 0) {
      await prisma.notification.createMany({
        data: users.map((u) => ({
          userId: u.id,
          type: "market_open",
          message: `New market: ${question}`,
          link: `/markets/${market.id}`,
        })),
      });
    }

    return NextResponse.json(market, { status: 201 });
  } catch (error) {
    console.error("POST /api/markets error:", error);
    return NextResponse.json(
      { error: "Failed to create market" },
      { status: 500 }
    );
  }
}
