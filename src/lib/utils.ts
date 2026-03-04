import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRelativeTime(date: Date): string {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 60) return "just now";
  if (diffMin < 60) return `${diffMin}m`;
  if (diffHour < 24) return `${diffHour}h`;
  if (diffDay < 7) return `${diffDay}d`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

export function formatPoints(points: number): string {
  if (points >= 1000000) return `${(points / 1000000).toFixed(1)}M`;
  if (points >= 1000) return `${(points / 1000).toFixed(1)}K`;
  return points.toString();
}

export function calculateOdds(
  options: { id: string; _count?: { bets: number } }[],
  bets: { optionId: string; amount: number }[]
): Map<string, number> {
  const totals = new Map<string, number>();
  let grandTotal = 0;

  for (const option of options) {
    totals.set(option.id, 0);
  }

  for (const bet of bets) {
    const current = totals.get(bet.optionId) || 0;
    totals.set(bet.optionId, current + bet.amount);
    grandTotal += bet.amount;
  }

  const odds = new Map<string, number>();
  for (const [optionId] of totals) {
    const amount = totals.get(optionId) || 0;
    odds.set(optionId, grandTotal > 0 ? (amount / grandTotal) * 100 : 100 / options.length);
  }

  return odds;
}
