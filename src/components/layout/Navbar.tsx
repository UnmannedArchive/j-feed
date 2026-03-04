"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Home,
  TrendingUp,
  Trophy,
  LogIn,
  LogOut,
  User,
  Twitter,
} from "lucide-react";
import { NotificationBell } from "@/components/notifications/NotificationBell";

const navItems = [
  { href: "/", label: "Home", icon: Home },
  { href: "/predictions", label: "Predictions", icon: TrendingUp },
  { href: "/leaderboard", label: "Leaderboard", icon: Trophy },
];

export function Navbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const router = useRouter();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-card-border bg-card shadow-sm">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <Twitter className="h-7 w-7 text-accent transition-transform group-hover:scale-110" />
          <span className="text-lg font-bold text-foreground hidden sm:inline">J</span>
        </Link>

        <div className="flex items-center">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex items-center gap-1.5 px-5 py-4 text-sm font-semibold transition-colors hover:text-accent hover:bg-accent-light"
              >
                <item.icon className={`h-[18px] w-[18px] ${isActive ? "text-accent" : "text-muted"}`} />
                <span className={`hidden sm:inline ${isActive ? "text-accent" : "text-muted"}`}>
                  {item.label}
                </span>
                {isActive && (
                  <motion.div
                    layoutId="navbar-indicator"
                    className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-accent"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-1.5">
          {session ? (
            <>
              <NotificationBell />
              <Link
                href="/profile"
                className="flex h-9 w-9 items-center justify-center rounded-full overflow-hidden border-2 border-transparent hover:border-accent transition-all"
              >
                {session.user?.image ? (
                  <img
                    src={session.user.image}
                    alt={session.user.name || ""}
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-surface">
                    <User className="h-4 w-4 text-muted" />
                  </div>
                )}
              </Link>
              <button
                onClick={() => signOut()}
                className="flex h-9 w-9 items-center justify-center rounded-full hover:bg-accent-light transition-colors"
                title="Sign out"
              >
                <LogOut className="h-4 w-4 text-muted" />
              </button>
            </>
          ) : (
            <button
              onClick={() => router.push("/signin")}
              className="flex items-center gap-2 rounded-full bg-accent px-5 py-2 text-sm font-bold text-white transition-all hover:bg-accent-hover shadow-sm hover:shadow-md"
            >
              <LogIn className="h-4 w-4" />
              <span className="hidden sm:inline">Sign in</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
