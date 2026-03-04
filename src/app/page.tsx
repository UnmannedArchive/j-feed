"use client";

import { useState, useEffect, useCallback } from "react";
import { useSession } from "next-auth/react";
import { motion, AnimatePresence } from "framer-motion";
import PostCard from "@/components/feed/PostCard";
import PostComposer from "@/components/feed/PostComposer";
import FeedSkeleton from "@/components/feed/FeedSkeleton";
import CommentThread from "@/components/feed/CommentThread";
import type { PostWithRelations } from "@/lib/types";

type Filter = "latest" | "top";

export default function FeedPage() {
  const { data: session } = useSession();
  const [posts, setPosts] = useState<PostWithRelations[]>([]);
  const [filter, setFilter] = useState<Filter>("latest");
  const [loading, setLoading] = useState(true);
  const [expandedPost, setExpandedPost] = useState<string | null>(null);

  const fetchPosts = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/posts?filter=${filter}`);
      if (res.ok) {
        const data = await res.json();
        setPosts(data);
      }
    } catch {
      /* ignore */
    } finally {
      setLoading(false);
    }
  }, [filter]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  return (
    <div className="mx-auto max-w-3xl border-x border-card-border min-h-screen bg-card">
      <div className="sticky top-14 z-40 border-b border-card-border bg-card/95 backdrop-blur-sm">
        <div className="flex">
          {(["latest", "top"] as Filter[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="relative flex-1 py-3.5 text-center text-sm font-bold transition-colors hover:bg-card-hover"
            >
              <span className={filter === f ? "text-accent" : "text-muted"}>
                {f === "latest" ? "Latest" : "Top Jokes"}
              </span>
              {filter === f && (
                <motion.div
                  layoutId="feed-filter"
                  className="absolute bottom-0 left-1/2 h-[3px] w-14 -translate-x-1/2 rounded-full bg-accent"
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {session?.user?.role === "admin" && (
        <PostComposer onPost={fetchPosts} />
      )}

      {loading ? (
        <FeedSkeleton />
      ) : posts.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-lg font-bold text-foreground">Welcome to J</p>
          <p className="mt-1 text-sm text-muted">
            {session?.user?.role === "admin"
              ? "Write your first joke above!"
              : "Check back soon for some laughs."}
          </p>
        </div>
      ) : (
        <AnimatePresence mode="popLayout">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ delay: i * 0.04 }}
            >
              <div
                onClick={() =>
                  setExpandedPost(expandedPost === post.id ? null : post.id)
                }
              >
                <PostCard post={post} currentUserId={session?.user?.id} />
              </div>
              <AnimatePresence>
                {expandedPost === post.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden border-b border-card-border bg-card"
                  >
                    <div className="px-4 pb-4">
                      <CommentThread postId={post.id} initialComments={[]} />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </AnimatePresence>
      )}
    </div>
  );
}
