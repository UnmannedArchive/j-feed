"use client";

import { useState } from "react";
import { Reply } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { cn, formatRelativeTime } from "@/lib/utils";
import type { CommentWithRelations } from "@/lib/types";

interface CommentThreadProps {
  postId: string;
  initialComments: CommentWithRelations[];
}

export default function CommentThread({
  postId,
  initialComments,
}: CommentThreadProps) {
  const [comments, setComments] = useState(initialComments);
  const [newComment, setNewComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function submitComment(content: string, parentId?: string) {
    setSubmitting(true);
    try {
      const res = await fetch(`/api/posts/${postId}/comments`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content, parentId }),
      });

      if (res.ok) {
        const comment: CommentWithRelations = await res.json();

        if (parentId) {
          setComments((prev) => insertReply(prev, parentId, comment));
        } else {
          setComments((prev) => [comment, ...prev]);
        }

        return true;
      }
    } finally {
      setSubmitting(false);
    }
    return false;
  }

  async function handleTopLevelSubmit() {
    if (!newComment.trim()) return;
    const ok = await submitComment(newComment.trim());
    if (ok) setNewComment("");
  }

  return (
    <div className="border-t border-card-border">
      <div className="flex gap-3 border-b border-card-border p-4">
        <textarea
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          placeholder="Tweet your reply..."
          rows={2}
          className="flex-1 resize-none rounded-lg border border-card-border bg-surface p-2.5 text-sm text-foreground placeholder:text-secondary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20"
        />
        <button
          onClick={handleTopLevelSubmit}
          disabled={!newComment.trim() || submitting}
          className={cn(
            "self-end rounded-full bg-accent px-5 py-2 text-sm font-bold text-white transition-all shadow-sm",
            newComment.trim() && !submitting
              ? "hover:bg-accent-hover hover:shadow-md"
              : "cursor-not-allowed opacity-50"
          )}
        >
          Reply
        </button>
      </div>

      <AnimatePresence initial={false}>
        {comments.map((comment) => (
          <CommentItem
            key={comment.id}
            comment={comment}
            depth={0}
            onReply={submitComment}
            submitting={submitting}
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

function insertReply(
  comments: CommentWithRelations[],
  parentId: string,
  reply: CommentWithRelations
): CommentWithRelations[] {
  return comments.map((c) => {
    if (c.id === parentId) {
      return { ...c, replies: [...c.replies, reply] };
    }
    if (c.replies.length > 0) {
      return { ...c, replies: insertReply(c.replies, parentId, reply) };
    }
    return c;
  });
}

interface CommentItemProps {
  comment: CommentWithRelations;
  depth: number;
  onReply: (content: string, parentId: string) => Promise<boolean>;
  submitting: boolean;
}

function CommentItem({ comment, depth, onReply, submitting }: CommentItemProps) {
  const [replying, setReplying] = useState(false);
  const [replyText, setReplyText] = useState("");

  async function handleReply() {
    if (!replyText.trim()) return;
    const ok = await onReply(replyText.trim(), comment.id);
    if (ok) {
      setReplyText("");
      setReplying(false);
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className={cn(depth > 0 && "ml-10 border-l-2 border-card-border")}
    >
      <div className="flex gap-3 px-4 py-3">
        {comment.author.image ? (
          <img
            src={comment.author.image}
            alt={comment.author.name ?? "User"}
            className="h-8 w-8 shrink-0 rounded-full border border-card-border"
          />
        ) : (
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
            {(comment.author.name ?? "?").charAt(0).toUpperCase()}
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-foreground">
              {comment.author.name}
            </span>
            <span className="text-xs text-muted">
              {formatRelativeTime(new Date(comment.createdAt))}
            </span>
          </div>

          <p className="mt-0.5 text-sm text-foreground leading-relaxed">{comment.content}</p>

          <button
            onClick={() => setReplying((prev) => !prev)}
            className="mt-1 flex items-center gap-1 text-xs text-muted transition-colors hover:text-accent"
          >
            <Reply size={14} />
            Reply
          </button>

          <AnimatePresence>
            {replying && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-2 flex gap-2"
              >
                <textarea
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  placeholder="Write a reply..."
                  rows={2}
                  className="flex-1 resize-none rounded-lg border border-card-border bg-surface p-2 text-sm text-foreground placeholder:text-secondary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/20"
                />
                <button
                  onClick={handleReply}
                  disabled={!replyText.trim() || submitting}
                  className={cn(
                    "self-end rounded-full bg-accent px-4 py-1.5 text-xs font-bold text-white transition-all shadow-sm",
                    replyText.trim() && !submitting
                      ? "hover:bg-accent-hover"
                      : "cursor-not-allowed opacity-50"
                  )}
                >
                  Reply
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {comment.replies.map((reply) => (
          <CommentItem
            key={reply.id}
            comment={reply}
            depth={depth + 1}
            onReply={onReply}
            submitting={submitting}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
