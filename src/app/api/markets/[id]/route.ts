import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const market = await prisma.market.findUnique({
      where: { id },
      include: {
        options: {
          include: {
            bets: {
              select: { id: true, userId: true, amount: true, payout: true },
            },
            _count: { select: { bets: true } },
          },
        },
        bets: true,
        _count: { select: { bets: true, options: true } },
      },
    });

    if (!market) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 });
    }

    return NextResponse.json(market);
  } catch (error) {
    console.error("GET /api/markets/[id] error:", error);
    return NextResponse.json(
      { error: "Failed to fetch market" },
      { status: 500 }
    );
  }
}
