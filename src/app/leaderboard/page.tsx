"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Trophy, TrendingUp, Target, Flame, Medal } from "lucide-react";
import { formatPoints } from "@/lib/utils";
import type { LeaderboardUser } from "@/lib/types";

export default function LeaderboardPage() {
  const [users, setUsers] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchLeaderboard() {
      try {
        const res = await fetch("/api/leaderboard");
        if (res.ok) {
          const data = await res.json();
          setUsers(data);
        }
      } catch {
        /* ignore */
      } finally {
        setLoading(false);
      }
    }
    fetchLeaderboard();
  }, []);

  const getRankIcon = (rank: number) => {
    if (rank === 0) return <span className="text-lg">🥇</span>;
    if (rank === 1) return <span className="text-lg">🥈</span>;
    if (rank === 2) return <span className="text-lg">🥉</span>;
    return (
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-surface text-xs font-bold text-muted">
        {rank + 1}
      </span>
    );
  };

  return (
    <div className="mx-auto max-w-3xl min-h-screen border-x border-card-border bg-card">
      <div className="sticky top-16 z-40 border-b border-card-border bg-card/95 backdrop-blur-sm">
        <div className="flex items-center gap-2 px-4 py-4">
          <Trophy className="h-5 w-5 text-warning" />
          <h1 className="text-lg font-bold text-foreground">Leaderboard</h1>
        </div>
      </div>

      {loading ? (
        <div className="space-y-0">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="flex items-center gap-4 border-b border-card-border bg-card p-4"
            >
              <div className="skeleton h-7 w-7 rounded-full bg-surface" />
              <div className="skeleton h-10 w-10 rounded-full bg-surface" />
              <div className="flex-1">
                <div className="skeleton mb-1 h-4 w-32 rounded bg-surface" />
                <div className="skeleton h-3 w-48 rounded bg-surface" />
              </div>
              <div className="skeleton h-6 w-16 rounded bg-surface" />
            </div>
          ))}
        </div>
      ) : users.length === 0 ? (
        <div className="py-20 text-center">
          <Trophy className="mx-auto h-12 w-12 text-secondary mb-3" />
          <p className="text-lg font-bold text-foreground">No predictions yet</p>
          <p className="mt-1 text-sm text-muted">
            Start betting on predictions to appear here!
          </p>
        </div>
      ) : (
        <div>
          {users.map((user, i) => (
            <motion.div
              key={user.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 border-b border-card-border bg-card p-4 transition-colors hover:bg-card-hover"
            >
              <div className="flex w-7 items-center justify-center">
                {getRankIcon(i)}
              </div>

              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border border-card-border bg-surface">
                {user.image ? (
                  <img
                    src={user.image}
                    alt={user.name || ""}
                    className="h-10 w-10 rounded-full object-cover"
                  />
                ) : (
                  <span className="text-sm font-bold text-muted">
                    {user.name?.[0] || "?"}
                  </span>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-bold text-foreground truncate">{user.name || "Anonymous"}</p>
                <div className="flex items-center gap-3 text-xs text-muted">
                  <span className="flex items-center gap-1">
                    <Target className="h-3 w-3" />
                    {user.totalBets} bets
                  </span>
                  <span className="flex items-center gap-1">
                    <TrendingUp className="h-3 w-3" />
                    {Math.round(user.winRate * 100)}% win
                  </span>
                  {user.biggestWin > 0 && (
                    <span className="flex items-center gap-1">
                      <Flame className="h-3 w-3" />
                      {formatPoints(user.biggestWin)} best
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right">
                <p className="font-bold text-accent">
                  {formatPoints(user.points)}
                </p>
                <p className="text-xs text-muted">points</p>
              </div>

              {i < 3 && (
                <Medal
                  className={`h-4 w-4 ${
                    i === 0
                      ? "text-yellow-400"
                      : i === 1
                        ? "text-gray-300"
                        : "text-amber-600"
                  }`}
                />
              )}
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
