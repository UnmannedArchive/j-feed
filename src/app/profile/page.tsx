"use client";

import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  User,
  Trophy,
  Target,
  TrendingUp,
  Flame,
  Calendar,
  LogIn,
} from "lucide-react";
import { formatPoints } from "@/lib/utils";
import { useRouter } from "next/navigation";

type ProfileStats = {
  points: number;
  totalBets: number;
  wins: number;
  winRate: number;
  biggestWin: number;
  rank: number;
};

export default function ProfilePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [stats, setStats] = useState<ProfileStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!session?.user?.id) {
      setLoading(false);
      return;
    }

    async function fetchStats() {
      try {
        const res = await fetch("/api/leaderboard");
        if (res.ok) {
          const users = await res.json();
          const userIndex = users.findIndex(
            (u: { id: string }) => u.id === session!.user.id
          );
          if (userIndex >= 0) {
            const user = users[userIndex];
            setStats({
              points: user.points,
              totalBets: user.totalBets,
              wins: user.wins,
              winRate: user.winRate,
              biggestWin: user.biggestWin,
              rank: userIndex + 1,
            });
          } else {
            setStats({
              points: (session!.user as Record<string, unknown>).points as number || 1000,
              totalBets: 0,
              wins: 0,
              winRate: 0,
              biggestWin: 0,
              rank: users.length + 1,
            });
          }
        }
      } catch {
        /* ignore */
      } finally {
        setLoading(false);
      }
    }
    fetchStats();
  }, [session]);

  if (status === "loading" || loading) {
    return (
      <div className="mx-auto max-w-3xl p-4">
        <div className="rounded-xl border border-card-border bg-card p-6 shadow-sm">
          <div className="flex items-center gap-4 mb-6">
            <div className="skeleton h-16 w-16 rounded-full bg-surface" />
            <div>
              <div className="skeleton mb-2 h-6 w-40 rounded bg-surface" />
              <div className="skeleton h-4 w-32 rounded bg-surface" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="skeleton h-20 rounded-lg bg-surface" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="mx-auto max-w-3xl py-20 text-center">
        <User className="mx-auto h-16 w-16 text-secondary mb-4" />
        <h1 className="text-2xl font-bold text-foreground mb-2">Sign in to view your profile</h1>
        <p className="text-muted mb-6">
          Track your prediction record, points, and ranking.
        </p>
        <button
          onClick={() => router.push("/signin")}
          className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-bold text-white shadow-sm transition-colors hover:bg-accent/90"
        >
          <LogIn className="h-4 w-4" />
          Sign in
        </button>
      </div>
    );
  }

  const statCards = [
    {
      label: "Points",
      value: formatPoints(stats?.points ?? 1000),
      icon: Trophy,
      color: "text-accent",
    },
    {
      label: "Rank",
      value: `#${stats?.rank ?? "—"}`,
      icon: TrendingUp,
      color: "text-warning",
    },
    {
      label: "Total Bets",
      value: stats?.totalBets ?? 0,
      icon: Target,
      color: "text-success",
    },
    {
      label: "Win Rate",
      value: `${Math.round((stats?.winRate ?? 0) * 100)}%`,
      icon: Flame,
      color: "text-danger",
    },
  ];

  return (
    <div className="mx-auto max-w-3xl p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-xl border border-card-border bg-card shadow-sm overflow-hidden"
      >
        <div className="h-28 bg-gradient-to-r from-accent/30 to-accent/10" />

        <div className="px-6 pb-6">
          <div className="-mt-12 flex items-end gap-4 mb-6">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full border-4 border-card bg-surface shadow-sm">
              {session.user.image ? (
                <img
                  src={session.user.image}
                  alt={session.user.name || ""}
                  className="h-20 w-20 rounded-full object-cover"
                />
              ) : (
                <User className="h-8 w-8 text-muted" />
              )}
            </div>
            <div className="pb-1">
              <h1 className="text-xl font-bold text-foreground">
                {session.user.name || "Anonymous"}
              </h1>
              <div className="flex items-center gap-2 text-sm text-muted">
                <Calendar className="h-3 w-3" />
                <span>Member</span>
                {session.user.role === "admin" && (
                  <span className="rounded-full bg-accent/20 px-2 py-0.5 text-xs font-bold text-accent">
                    Admin
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {statCards.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className="rounded-lg border border-card-border bg-surface p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <stat.icon className={`h-4 w-4 ${stat.color}`} />
                  <span className="text-xs text-muted font-medium">{stat.label}</span>
                </div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
              </motion.div>
            ))}
          </div>

          {stats && stats.biggestWin > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="mt-4 rounded-lg border border-card-border bg-surface p-4"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs text-muted font-medium">Biggest Win</p>
                  <p className="text-lg font-bold text-success">
                    +{formatPoints(stats.biggestWin)} pts
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted font-medium">Wins / Losses</p>
                  <p className="text-lg font-bold">
                    <span className="text-success">{stats.wins}</span>
                    <span className="text-muted"> / </span>
                    <span className="text-danger">
                      {stats.totalBets - stats.wins}
                    </span>
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
