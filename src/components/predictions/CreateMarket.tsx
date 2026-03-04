"use client";

import { useState } from "react";
import { useSession } from "next-auth/react";
import { motion } from "framer-motion";
import { Plus, X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface CreateMarketProps {
  onCreated?: () => void;
}

export default function CreateMarket({ onCreated }: CreateMarketProps) {
  const { data: session } = useSession();
  const [question, setQuestion] = useState("");
  const [description, setDescription] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [closesAt, setClosesAt] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (session?.user?.role !== "admin") return null;

  function addOption() {
    setOptions((prev) => [...prev, ""]);
  }

  function removeOption(index: number) {
    if (options.length <= 2) return;
    setOptions((prev) => prev.filter((_, i) => i !== index));
  }

  function updateOption(index: number, value: string) {
    setOptions((prev) => prev.map((o, i) => (i === index ? value : o)));
  }

  function validate(): string | null {
    if (!question.trim()) return "Question is required";
    const filled = options.filter((o) => o.trim());
    if (filled.length < 2) return "At least 2 options are required";
    if (!closesAt) return "Closing date is required";
    if (new Date(closesAt) <= new Date()) return "Closing date must be in the future";
    return null;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/markets", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.trim(),
          description: description.trim(),
          options: options.filter((o) => o.trim()),
          closesAt: new Date(closesAt).toISOString(),
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error ?? "Failed to create market");
      }

      setQuestion("");
      setDescription("");
      setOptions(["", ""]);
      setClosesAt("");
      onCreated?.();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="border border-card-border rounded-xl bg-card shadow-sm p-4"
    >
      <h2 className="text-lg font-bold text-foreground mb-4">
        Create Prediction Market
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-muted mb-1.5">
            Question
          </label>
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="Will X happen by Y date?"
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-card text-foreground text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all placeholder:text-secondary/60"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-muted mb-1.5">
            Description (optional)
          </label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={2}
            placeholder="Additional context..."
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-card text-foreground text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all resize-none placeholder:text-secondary/60"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-muted mb-1.5">
            Options
          </label>
          <div className="space-y-2">
            {options.map((opt, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  value={opt}
                  onChange={(e) => updateOption(i, e.target.value)}
                  placeholder={`Option ${i + 1}`}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-card-border bg-card text-foreground text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all placeholder:text-secondary/60"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => removeOption(i)}
                    className="p-2 rounded-full text-secondary hover:text-danger hover:bg-surface transition-colors"
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={addOption}
            className="mt-2 flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          >
            <Plus size={14} />
            Add option
          </button>
        </div>

        <div>
          <label className="block text-sm font-medium text-muted mb-1.5">
            Closes At
          </label>
          <input
            type="datetime-local"
            value={closesAt}
            onChange={(e) => setClosesAt(e.target.value)}
            className="w-full px-4 py-2.5 rounded-lg border border-card-border bg-card text-foreground text-sm outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all"
          />
        </div>

        {error && <p className="text-sm text-danger">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className={cn(
            "w-full py-2.5 rounded-full text-sm font-bold transition-all",
            loading
              ? "bg-surface text-secondary cursor-not-allowed"
              : "bg-accent text-white shadow-sm hover:bg-accent/90 active:scale-[0.98]"
          )}
        >
          {loading ? (
            <Loader2 size={18} className="animate-spin mx-auto" />
          ) : (
            "Create Market"
          )}
        </button>
      </form>
    </motion.div>
  );
}
