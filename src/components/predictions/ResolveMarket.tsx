"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import { Trophy, Loader2, AlertTriangle } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MarketWithRelations } from "@/lib/types";

interface ResolveMarketProps {
  market: MarketWithRelations;
  onResolved: () => void;
}

export default function ResolveMarket({
  market,
  onResolved,
}: ResolveMarketProps) {
  const { data: session } = useSession();
  const [selectedOption, setSelectedOption] = useState<string>("");
  const [confirming, setConfirming] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (session?.user?.role !== "admin" || market.status !== "closed") return null;

  async function handleResolve() {
    if (!confirming) {
      if (!selectedOption) {
        setError("Select the winning option");
        return;
      }
      setError(null);
      setConfirming(true);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch(`/api/markets/${market.id}/resolve`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ winnerId: selectedOption }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to resolve market");
      }

      onResolved();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      setConfirming(false);
    } finally {
      setLoading(false);
    }
  }

  const selectedLabel = market.options.find(
    (o) => o.id === selectedOption
  )?.label;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border border-card-border rounded-xl bg-card shadow-sm p-4"
    >
      <div className="flex items-center gap-2 mb-3">
        <Trophy size={18} className="text-warning" />
        <h3 className="text-sm font-bold text-foreground">
          Resolve this market
        </h3>
      </div>

      <AnimatePresence mode="wait">
        {!confirming ? (
          <motion.div
            key="select"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-2 mb-4"
          >
            {market.options.map((option) => {
              const selected = selectedOption === option.id;
              return (
                <button
                  key={option.id}
                  onClick={() => {
                    setSelectedOption(option.id);
                    setError(null);
                  }}
                  className={cn(
                    "w-full flex items-center px-4 py-3 rounded-lg border text-sm font-medium transition-all text-left",
                    selected
                      ? "border-success bg-success/8 text-success shadow-sm"
                      : "border-card-border bg-card text-foreground hover:bg-card-hover"
                  )}
                >
                  {option.label}
                </button>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="confirm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="mb-4 p-3 rounded-lg bg-warning/8 border border-warning/15"
          >
            <div className="flex items-start gap-2">
              <AlertTriangle size={16} className="text-warning mt-0.5 shrink-0" />
              <div className="text-sm">
                <p className="font-semibold text-warning mb-1">
                  Confirm resolution
                </p>
                <p className="text-muted">
                  Resolve with winner:{" "}
                  <span className="text-foreground font-medium">
                    {selectedLabel}
                  </span>
                  ? This cannot be undone.
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {error && <p className="text-sm text-danger mb-3">{error}</p>}

      <div className="flex items-center gap-2">
        {confirming && (
          <button
            onClick={() => setConfirming(false)}
            disabled={loading}
            className="flex-1 py-2 rounded-full text-sm font-bold border border-card-border text-secondary hover:text-foreground hover:bg-card-hover transition-colors"
          >
            Cancel
          </button>
        )}
        <button
          onClick={handleResolve}
          disabled={loading}
          className={cn(
            "flex-1 py-2 rounded-full text-sm font-bold transition-all",
            confirming
              ? "bg-success text-white shadow-sm hover:bg-success/90 active:scale-[0.98]"
              : selectedOption
                ? "bg-accent text-white shadow-sm hover:bg-accent/90 active:scale-[0.98]"
                : "bg-surface text-secondary cursor-not-allowed"
          )}
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin mx-auto" />
          ) : confirming ? (
            "Confirm"
          ) : (
            "Resolve"
          )}
        </button>
      </div>
    </motion.div>
  );
}
