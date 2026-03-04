"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Coins, Clock, CheckCircle } from "lucide-react";
import { cn, formatRelativeTime, formatPoints, calculateOdds } from "@/lib/utils";
import type { MarketWithRelations } from "@/lib/types";
import BetDialog from "./BetDialog";

const BAR_COLORS = [
  "bg-accent",
  "bg-success",
  "bg-warning",
  "bg-danger",
  "bg-[#a855f7]",
  "bg-[#ec4899]",
  "bg-[#f97316]",
  "bg-[#06b6d4]",
];

interface MarketCardProps {
  market: MarketWithRelations;
  currentUserId: string | undefined;
}

function getStatusBadge(status: string) {
  switch (status) {
    case "open":
      return { label: "Open", className: "bg-success/10 text-success border border-success/20" };
    case "closed":
      return { label: "Closed", className: "bg-warning/10 text-warning border border-warning/20" };
    case "resolved":
      return { label: "Resolved", className: "bg-accent-light text-accent border border-accent/20" };
    default:
      return { label: status, className: "bg-surface text-secondary border border-card-border" };
  }
}

function getTimeRemaining(closesAt: Date): string {
  const now = new Date();
  const diff = new Date(closesAt).getTime() - now.getTime();
  if (diff <= 0) return "Closed";
  const hours = Math.floor(diff / (1000 * 60 * 60));
  const days = Math.floor(hours / 24);
  if (days > 0) return `${days}d ${hours % 24}h left`;
  const minutes = Math.floor(diff / (1000 * 60));
  if (hours > 0) return `${hours}h ${minutes % 60}m left`;
  return `${minutes}m left`;
}

export default function MarketCard({ market, currentUserId }: MarketCardProps) {
  const [betOpen, setBetOpen] = useState(false);

  const badge = getStatusBadge(market.status);
  const odds = calculateOdds(market.options, market.bets);
  const totalPool = market.bets.reduce((sum, b) => sum + b.amount, 0);
  const participantIds = new Set(market.bets.map((b) => b.userId));

  return (
    <>
      <motion.div
        whileHover={{ y: -2 }}
        transition={{ duration: 0.2 }}
        className="border border-card-border rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow p-4"
      >
        <div className="flex items-start justify-between gap-3 mb-3">
          <h3 className="text-lg font-bold text-foreground leading-snug">
            {market.question}
          </h3>
          <span
            className={cn(
              "shrink-0 text-xs font-semibold px-2.5 py-1 rounded-full",
              badge.className
            )}
          >
            {badge.label}
          </span>
        </div>

        {market.description && (
          <p className="text-sm text-muted mb-4">{market.description}</p>
        )}

        <div className="space-y-2.5 mb-4">
          {market.options.map((option, i) => {
            const pct = odds.get(option.id) ?? 0;
            const isWinner =
              market.status === "resolved" && market.winnerId === option.id;

            return (
              <div key={option.id}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span
                    className={cn(
                      "flex items-center gap-1.5 font-medium",
                      isWinner ? "text-success" : "text-foreground"
                    )}
                  >
                    {isWinner && <CheckCircle size={14} />}
                    {option.label}
                  </span>
                  <span className="text-secondary">{pct.toFixed(0)}%</span>
                </div>
                <div className="h-2 rounded-full bg-surface overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className={cn(
                      "h-full rounded-full",
                      isWinner ? "bg-success" : BAR_COLORS[i % BAR_COLORS.length]
                    )}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-xs text-secondary">
            <span className="flex items-center gap-1">
              <Users size={14} />
              {participantIds.size}
            </span>
            <span className="flex items-center gap-1">
              <Coins size={14} />
              {formatPoints(totalPool)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={14} />
              {market.status === "resolved"
                ? formatRelativeTime(new Date(market.resolvedAt!))
                : getTimeRemaining(market.closesAt)}
            </span>
          </div>

          {market.status === "open" && currentUserId && (
            <button
              onClick={() => setBetOpen(true)}
              className="text-sm font-semibold px-4 py-1.5 rounded-full bg-accent text-white shadow-sm hover:bg-accent/90 transition-all active:scale-95"
            >
              Place Bet
            </button>
          )}
        </div>
      </motion.div>

      <BetDialog
        market={market}
        isOpen={betOpen}
        onClose={() => setBetOpen(false)}
        onBetPlaced={() => setBetOpen(false)}
      />
    </>
  );
}
