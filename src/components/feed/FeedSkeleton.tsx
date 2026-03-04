"use client";

export default function FeedSkeleton() {
  return (
    <div className="animate-fade-in">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="border-b border-card-border bg-card px-4 py-3"
        >
          <div className="flex gap-3">
            <div className="skeleton h-12 w-12 shrink-0 rounded-full" />

            <div className="min-w-0 flex-1 space-y-3">
              <div className="flex items-center gap-2">
                <div className="skeleton h-4 w-24 rounded" />
                <div className="skeleton h-3.5 w-16 rounded" />
                <div className="skeleton h-3 w-8 rounded" />
              </div>

              <div className="space-y-2">
                <div className="skeleton h-4 w-full rounded" />
                <div
                  className="skeleton h-4 rounded"
                  style={{ width: `${75 - i * 10}%` }}
                />
              </div>

              <div className="flex items-center justify-between max-w-[400px]">
                <div className="skeleton h-4 w-10 rounded" />
                <div className="skeleton h-4 w-10 rounded" />
                <div className="skeleton h-4 w-10 rounded" />
                <div className="skeleton h-4 w-10 rounded" />
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
