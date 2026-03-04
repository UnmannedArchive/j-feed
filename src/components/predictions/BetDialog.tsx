"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Loader2 } from "lucide-react";
import { cn, calculateOdds, formatPoints } from "@/lib/utils";
import type { MarketWithRelations } from "@/lib/types";

interface BetDialogProps {
  market: MarketWithRelations;
  isOpen: boolean;
  onClose: () => void;
  onBetPlaced: () => void;
}

export default function BetDialog({
  market,
  isOpen,
  onClose,
  onBetPlaced,
}: BetDialogProps) {
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [amount, setAmount] = useState<number>(10);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const odds = calculateOdds(market.options, market.bets);
  const totalPool = market.bets.reduce((sum, b) => sum + b.amount, 0);

  function getPotentialPayout(): number {
    if (!selectedOption || amount <= 0) return 0;
    const optionPct = (odds.get(selectedOption) ?? 0) / 100;
    if (optionPct <= 0) return amount * market.options.length;
    const newTotal = totalPool + amount;
    const optionTotal =
      market.bets
        .filter((b) => b.optionId === selectedOption)
        .reduce((s, b) => s + b.amount, 0) + amount;
    const share = amount / optionTotal;
    return Math.round(share * newTotal);
  }

  async function handleSubmit() {
    if (!selectedOption) {
      setError("Select an option");
      return;
    }
    if (amount < 1) {
      setError("Minimum bet is 1 point");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/markets/${market.id}/bet`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ optionId: selectedOption, amount }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to place bet");
      }

      setSelectedOption("");
      setAmount(10);
      onBetPlaced();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            transition={{ duration: 0.2 }}
            className="w-full max-w-md border border-card-border rounded-xl bg-card shadow-xl p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between mb-4">
              <h2 className="text-lg font-bold text-foreground pr-4">
                {market.question}
              </h2>
              <button
                onClick={onClose}
                className="shrink-0 p-1.5 rounded-full text-secondary hover:text-foreground hover:bg-surface transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            <div className="space-y-2 mb-5">
              {market.options.map((option) => {
                const pct = odds.get(option.id) ?? 0;
                const selected = selectedOption === option.id;
                return (
                  <button
                    key={option.id}
                    onClick={() => setSelectedOption(option.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-lg border text-sm font-medium transition-all text-left",
                      selected
                        ? "border-accent bg-accent-light text-accent shadow-sm"
                        : "border-card-border bg-card text-foreground hover:bg-card-hover"
                    )}
                  >
                    <span>{option.label}</span>
                    <span className={cn(selected ? "text-accent/70" : "text-secondary")}>{pct.toFixed(0)}%</span>
                  </button>
                );
              })}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-muted mb-1.5">
                Bet Amount
              </label>
              <input
                type="number"
                min={1}
                value={amount}
                onChange={(e) => setAmount(Math.max(1, Number(e.target.value)))}
                className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-surface text-foreground text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all"
              />
            </div>

            <div className="flex items-center justify-between text-sm mb-5 px-1">
              <span className="text-secondary">Potential Payout</span>
              <span className="font-bold text-success">
                {formatPoints(getPotentialPayout())} pts
              </span>
            </div>

            {error && (
              <p className="text-sm text-danger mb-3 px-1">{error}</p>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading || !selectedOption}
              className={cn(
                "w-full py-2.5 rounded-full text-sm font-bold transition-all",
                selectedOption
                  ? "bg-accent text-white shadow-sm hover:bg-accent/90 active:scale-[0.98]"
                  : "bg-surface text-secondary cursor-not-allowed"
              )}
            >
              {loading ? (
                <Loader2 size={18} className="animate-spin mx-auto" />
              ) : (
                "Place Bet"
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
