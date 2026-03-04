"use client";

import { useState, useRef, type KeyboardEvent } from "react";
import { Image, BarChart2, Smile, MapPin, X } from "lucide-react";
import { useSession } from "next-auth/react";
import { cn } from "@/lib/utils";

interface PostComposerProps {
  onPost?: () => void;
}

export default function PostComposer({ onPost }: PostComposerProps) {
  const { data: session } = useSession();
  const [content, setContent] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagInput, setTagInput] = useState("");
  const [isDraft, setIsDraft] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [focused, setFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  if (session?.user?.role !== "admin") return null;

  function addTag(raw: string) {
    const tag = raw.trim().replace(/^#/, "");
    if (tag && !tags.includes(tag)) {
      setTags((prev) => [...prev, tag]);
    }
    setTagInput("");
  }

  function handleTagKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      addTag(tagInput);
    }
    if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      setTags((prev) => prev.slice(0, -1));
    }
  }

  function removeTag(tag: string) {
    setTags((prev) => prev.filter((t) => t !== tag));
  }

  async function handleSubmit() {
    if (!content.trim() || submitting) return;
    setSubmitting(true);

    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          content: content.trim(),
          tags: tags.join(","),
          published: !isDraft,
        }),
      });

      if (res.ok) {
        setContent("");
        setTags([]);
        setTagInput("");
        setIsDraft(false);
        setFocused(false);
        onPost?.();
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="border-b border-card-border bg-card px-4 py-3">
      <div className="flex gap-3">
        {session.user.image ? (
          <img
            src={session.user.image}
            alt={session.user.name ?? "You"}
            className="h-12 w-12 shrink-0 rounded-full border border-card-border"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
            {(session.user.name ?? "?").charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <textarea
            ref={textareaRef}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            onFocus={() => setFocused(true)}
            placeholder="What's happening?"
            rows={focused ? 3 : 1}
            className="w-full resize-none bg-transparent text-xl text-foreground placeholder:text-secondary focus:outline-none transition-all"
          />

          {tags.length > 0 && (
            <div className="mb-2 flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="flex items-center gap-1 rounded-full bg-accent-light px-2.5 py-0.5 text-sm text-accent"
                >
                  #{tag}
                  <button
                    onClick={() => removeTag(tag)}
                    className="rounded-full p-0.5 transition-colors hover:bg-accent/20"
                  >
                    <X size={12} />
                  </button>
                </span>
              ))}
            </div>
          )}

          {focused && (
            <div className="mb-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyDown={handleTagKeyDown}
                placeholder="Add tags (press Enter)..."
                className="w-full bg-transparent text-sm text-foreground placeholder:text-secondary focus:outline-none"
              />
            </div>
          )}

          <div className={cn(
            "flex items-center justify-between border-t border-card-border pt-3",
            !focused && "border-t-0 pt-0"
          )}>
            <div className="flex items-center gap-1">
              <button className="rounded-full p-2 text-accent hover:bg-accent-light transition-colors" title="Media">
                <Image size={18} />
              </button>
              <button className="rounded-full p-2 text-accent hover:bg-accent-light transition-colors" title="Poll">
                <BarChart2 size={18} />
              </button>
              <button className="rounded-full p-2 text-accent hover:bg-accent-light transition-colors" title="Emoji">
                <Smile size={18} />
              </button>
              <button className="rounded-full p-2 text-accent hover:bg-accent-light transition-colors" title="Location">
                <MapPin size={18} />
              </button>

              {focused && (
                <label className="flex cursor-pointer items-center gap-1.5 ml-2 text-sm text-muted">
                  <input
                    type="checkbox"
                    checked={isDraft}
                    onChange={(e) => setIsDraft(e.target.checked)}
                    className="sr-only"
                  />
                  <div
                    className={cn(
                      "h-4 w-7 rounded-full transition-colors",
                      isDraft ? "bg-accent" : "bg-secondary"
                    )}
                  >
                    <div
                      className={cn(
                        "h-4 w-4 rounded-full bg-white shadow transition-transform",
                        isDraft && "translate-x-3"
                      )}
                    />
                  </div>
                  <span className="text-xs">Draft</span>
                </label>
              )}
            </div>

            <button
              onClick={handleSubmit}
              disabled={!content.trim() || submitting}
              className={cn(
                "rounded-full bg-accent px-6 py-2 text-sm font-bold text-white transition-all shadow-sm",
                content.trim() && !submitting
                  ? "hover:bg-accent-hover hover:shadow-md"
                  : "opacity-50 cursor-not-allowed"
              )}
            >
              {submitting ? "Posting..." : "Tweet"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
