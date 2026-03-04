"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import MarketCard from "@/components/predictions/MarketCard";
import CreateMarket from "@/components/predictions/CreateMarket";
import ResolveMarket from "@/components/predictions/ResolveMarket";
import type { MarketWithRelations } from "@/lib/types";
import { TrendingUp } from "lucide-react";

type StatusFilter = "all" | "open" | "closed" | "resolved";

export default function PredictionsPage() {
  const { data: session } = useSession();
  const [markets, setMarkets] = useState<MarketWithRelations[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");

  const fetchMarkets = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/markets");
      if (res.ok) {
        const data = await res.json();
        setMarkets(data);
      }
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMarkets();
  }, [fetchMarkets]);

  const filteredMarkets =
    statusFilter === "all"
      ? markets
      : markets.filter((m) => m.status === statusFilter);

  const filters: StatusFilter[] = ["all", "open", "closed", "resolved"];

  return (
    <div className="mx-auto max-w-3xl min-h-screen border-x border-card-border bg-card">
      <div className="sticky top-16 z-40 border-b border-card-border bg-card/95 backdrop-blur-sm">
        <div className="flex items-center gap-2 px-4 py-3">
          <TrendingUp className="h-5 w-5 text-accent" />
          <h1 className="text-lg font-bold text-foreground">Prediction Markets</h1>
        </div>
        <div className="flex">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setStatusFilter(f)}
              className="relative flex-1 py-3 text-center text-sm font-bold capitalize transition-colors hover:bg-card-hover"
            >
              <span
                className={statusFilter === f ? "text-accent" : "text-muted"}
              >
                {f}
              </span>
              {statusFilter === f && (
                <motion.div
                  layoutId="market-filter"
                  className="absolute bottom-0 left-1/2 h-1 w-12 -translate-x-1/2 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {session?.user?.role === "admin" && (
        <CreateMarket onCreated={fetchMarkets} />
      )}

      {loading ? (
        <div className="space-y-4 p-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="rounded-xl border border-card-border bg-card p-4 shadow-sm">
              <div className="skeleton mb-3 h-5 w-24 rounded bg-surface" />
              <div className="skeleton mb-4 h-6 w-3/4 rounded bg-surface" />
              <div className="space-y-2">
                <div className="skeleton h-8 w-full rounded-full bg-surface" />
                <div className="skeleton h-8 w-full rounded-full bg-surface" />
              </div>
              <div className="mt-4 flex gap-4">
                <div className="skeleton h-4 w-16 rounded bg-surface" />
                <div className="skeleton h-4 w-16 rounded bg-surface" />
                <div className="skeleton h-4 w-20 rounded bg-surface" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredMarkets.length === 0 ? (
        <div className="py-20 text-center">
          <TrendingUp className="mx-auto h-12 w-12 text-secondary mb-3" />
          <p className="text-lg font-bold text-foreground">No prediction markets</p>
          <p className="mt-1 text-sm text-muted">
            {statusFilter !== "all"
              ? `No ${statusFilter} markets right now.`
              : "Check back soon for some predictions!"}
          </p>
        </div>
      ) : (
        <div className="p-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filteredMarkets.map((market, i) => (
              <motion.div
                key={market.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: i * 0.05 }}
              >
                <MarketCard
                  market={market}
                  currentUserId={session?.user?.id}
                />
                {session?.user?.role === "admin" &&
                  market.status === "closed" && (
                    <div className="mt-2">
                      <ResolveMarket
                        market={market}
                        onResolved={fetchMarkets}
                      />
                    </div>
                  )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
