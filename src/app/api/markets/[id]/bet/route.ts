import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { auth } from "@/lib/auth";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id: marketId } = await params;
    const { optionId, amount } = await req.json();

    if (!optionId || !amount || amount <= 0) {
      return NextResponse.json(
        { error: "Valid optionId and positive amount are required" },
        { status: 400 }
      );
    }

    const market = await prisma.market.findUnique({
      where: { id: marketId },
      include: { options: true },
    });

    if (!market) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 });
    }
    if (market.status !== "open") {
      return NextResponse.json(
        { error: "Market is not open for betting" },
        { status: 400 }
      );
    }
    if (new Date(market.closesAt) < new Date()) {
      return NextResponse.json(
        { error: "Market betting period has closed" },
        { status: 400 }
      );
    }

    const validOption = market.options.find((o) => o.id === optionId);
    if (!validOption) {
      return NextResponse.json(
        { error: "Invalid option for this market" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { points: true },
    });
    if (!user || user.points < amount) {
      return NextResponse.json(
        { error: "Insufficient points" },
        { status: 400 }
      );
    }

    const [bet] = await prisma.$transaction([
      prisma.bet.create({
        data: {
          amount,
          userId: session.user.id,
          marketId,
          optionId,
        },
      }),
      prisma.user.update({
        where: { id: session.user.id },
        data: { points: { decrement: amount } },
      }),
    ]);

    return NextResponse.json(bet, { status: 201 });
  } catch (error) {
    console.error("POST /api/markets/[id]/bet error:", error);
    return NextResponse.json(
      { error: "Failed to place bet" },
      { status: 500 }
    );
  }
}
