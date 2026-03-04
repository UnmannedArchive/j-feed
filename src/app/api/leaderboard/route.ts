import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export async function GET() {
  try {
    const users = await prisma.user.findMany({
      orderBy: { points: "desc" },
      select: {
        id: true,
        name: true,
        image: true,
        points: true,
        bets: {
          select: { payout: true },
        },
      },
    });

    const leaderboard = users.map((user) => {
      const totalBets = user.bets.length;
      const wins = user.bets.filter((b) => b.payout > 0).length;
      const winRate = totalBets > 0 ? wins / totalBets : 0;
      const biggestWin = user.bets.reduce(
        (max, b) => Math.max(max, b.payout),
        0
      );

      return {
        id: user.id,
        name: user.name,
        image: user.image,
        points: user.points,
        totalBets,
        wins,
        winRate,
        biggestWin,
      };
    });

    return NextResponse.json(leaderboard);
  } catch (error) {
    console.error("GET /api/leaderboard error:", error);
    return NextResponse.json(
      { error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}
