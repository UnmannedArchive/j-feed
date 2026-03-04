"use client";

import { useState } from "react";
import { Heart, MessageCircle, Share, Repeat2 } from "lucide-react";
import { motion } from "framer-motion";
import { cn, formatRelativeTime } from "@/lib/utils";
import type { PostWithRelations } from "@/lib/types";

interface PostCardProps {
  post: PostWithRelations;
  currentUserId: string | undefined;
}

export default function PostCard({ post, currentUserId }: PostCardProps) {
  const isLiked = currentUserId
    ? post.likes.some((l) => l.userId === currentUserId)
    : false;
  const [liked, setLiked] = useState(isLiked);
  const [likeCount, setLikeCount] = useState(post._count.likes);
  const [animating, setAnimating] = useState(false);
  const [shared, setShared] = useState(false);

  const tags = post.tags
    ? post.tags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    : [];

  async function handleLike() {
    if (!currentUserId) return;

    setAnimating(true);
    setLiked((prev) => !prev);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));

    try {
      await fetch(`/api/posts/${post.id}/like`, { method: "POST" });
    } catch {
      setLiked((prev) => !prev);
      setLikeCount((prev) => (liked ? prev + 1 : prev - 1));
    }

    setTimeout(() => setAnimating(false), 450);
  }

  function handleShare() {
    const url = `${window.location.origin}/feed/${post.id}`;
    navigator.clipboard.writeText(url);
    setShared(true);
    setTimeout(() => setShared(false), 2000);
  }

  return (
    <article className="border-b border-card-border bg-card px-4 py-3 transition-colors hover:bg-card-hover cursor-pointer">
      <div className="flex gap-3">
        {post.author.image ? (
          <img
            src={post.author.image}
            alt={post.author.name ?? "User"}
            className="h-12 w-12 shrink-0 rounded-full border border-card-border"
          />
        ) : (
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
            {(post.author.name ?? "?").charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="font-bold text-foreground">
              {post.author.name}
            </span>
            {post.author.role === "admin" && (
              <svg viewBox="0 0 22 22" className="h-[18px] w-[18px] shrink-0" aria-label="Verified">
                <circle cx="11" cy="11" r="11" fill="#1da1f2" />
                <path d="M9.64 15.92l-3.98-4.01 1.41-1.42L9.64 13.1l5.29-5.33 1.41 1.42z" fill="white" />
              </svg>
            )}
            <span className="text-sm text-muted">@joseph</span>
            <span className="text-sm text-muted">·</span>
            <span className="text-sm text-muted hover:underline">
              {formatRelativeTime(new Date(post.createdAt))}
            </span>
          </div>

          <p className="mt-1 text-[15px] leading-relaxed text-foreground whitespace-pre-wrap">
            {post.content}
          </p>

          {tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {tags.map((tag) => (
                <span
                  key={tag}
                  className="text-sm text-accent hover:underline cursor-pointer"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}

          <div className="-ml-2 mt-2 flex items-center justify-between max-w-[400px]">
            <button
              className="group flex items-center gap-1 rounded-full p-2 text-muted transition-colors hover:text-accent hover:bg-accent-light"
              onClick={(e) => e.stopPropagation()}
            >
              <MessageCircle size={18} className="group-hover:scale-110 transition-transform" />
              <span className="text-[13px]">
                {post._count.comments > 0 ? post._count.comments : ""}
              </span>
            </button>

            <button
              className="group flex items-center gap-1 rounded-full p-2 text-muted transition-colors hover:text-success hover:bg-success/10"
              onClick={(e) => e.stopPropagation()}
            >
              <Repeat2 size={18} className="group-hover:scale-110 transition-transform" />
            </button>

            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={(e) => {
                e.stopPropagation();
                handleLike();
              }}
              className={cn(
                "group flex items-center gap-1 rounded-full p-2 transition-colors",
                liked
                  ? "text-danger"
                  : "text-muted hover:text-danger hover:bg-danger/10"
              )}
            >
              <Heart
                size={18}
                className={cn(
                  "transition-all group-hover:scale-110",
                  liked && "fill-danger",
                  animating && "animate-pulse-like"
                )}
              />
              <span className="text-[13px]">{likeCount > 0 ? likeCount : ""}</span>
            </motion.button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleShare();
              }}
              className="group flex items-center gap-1 rounded-full p-2 text-muted transition-colors hover:text-accent hover:bg-accent-light"
            >
              <Share size={18} className="group-hover:scale-110 transition-transform" />
              {shared && (
                <span className="text-[11px] text-accent font-medium">Copied!</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
