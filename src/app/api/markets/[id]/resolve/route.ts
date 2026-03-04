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

    const isAdmin =
      session.user.role === "admin" ||
      session.user.email === process.env.ADMIN_EMAIL;
    if (!isAdmin) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const { id: marketId } = await params;
    const { winnerId } = await req.json();

    if (!winnerId) {
      return NextResponse.json(
        { error: "winnerId is required" },
        { status: 400 }
      );
    }

    const market = await prisma.market.findUnique({
      where: { id: marketId },
      include: { options: true, bets: true },
    });

    if (!market) {
      return NextResponse.json({ error: "Market not found" }, { status: 404 });
    }
    if (market.status === "resolved") {
      return NextResponse.json(
        { error: "Market already resolved" },
        { status: 400 }
      );
    }

    const winningOption = market.options.find((o) => o.id === winnerId);
    if (!winningOption) {
      return NextResponse.json(
        { error: "Invalid winning option" },
        { status: 400 }
      );
    }

    const totalPool = market.bets.reduce((sum, bet) => sum + bet.amount, 0);
    const winningBets = market.bets.filter((b) => b.optionId === winnerId);
    const winningPool = winningBets.reduce((sum, b) => sum + b.amount, 0);

    const payoutUpdates = winningBets.map((bet) => {
      const payout =
        winningPool > 0 ? Math.floor((bet.amount / winningPool) * totalPool) : 0;
      return { betId: bet.id, userId: bet.userId, payout };
    });

    await prisma.$transaction([
      prisma.market.update({
        where: { id: marketId },
        data: {
          status: "resolved",
          resolvedAt: new Date(),
          winnerId,
        },
      }),
      ...payoutUpdates.map((p) =>
        prisma.bet.update({
          where: { id: p.betId },
          data: { payout: p.payout },
        })
      ),
      ...payoutUpdates.map((p) =>
        prisma.user.update({
          where: { id: p.userId },
          data: { points: { increment: p.payout } },
        })
      ),
    ]);

    const uniqueBettorIds = [...new Set(market.bets.map((b) => b.userId))];
    if (uniqueBettorIds.length > 0) {
      await prisma.notification.createMany({
        data: uniqueBettorIds.map((userId) => ({
          userId,
          type: "market_resolved",
          message: `Market resolved: "${market.question}" — Winner: ${winningOption.label}`,
          link: `/markets/${marketId}`,
        })),
      });
    }

    return NextResponse.json({ success: true, totalPool, payouts: payoutUpdates });
  } catch (error) {
    console.error("POST /api/markets/[id]/resolve error:", error);
    return NextResponse.json(
      { error: "Failed to resolve market" },
      { status: 500 }
    );
  }
}
