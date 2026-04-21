"use client";

import Link from "next/link";
import { NAV_LINKS, SITE } from "@/lib/content";
import { useActiveSection, useScrolled } from "@/lib/hooks";
import { ArrowUpRight } from "@/lib/icons";

export function Nav() {
  const sectionIds = NAV_LINKS.map((l) => l.id);
  const active = useActiveSection(sectionIds);
  const scrolled = useScrolled(24);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "backdrop-blur-xl bg-neutral-950/75 border-b border-white/[0.06]"
          : "bg-transparent"
      }`}
    >
      <div
        className={`max-w-5xl mx-auto px-6 flex items-center justify-between transition-all duration-300 ${
          scrolled ? "h-14" : "h-16"
        }`}
      >
        <Link
          href="#"
          className="group flex items-center gap-2 text-sm font-medium tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950 rounded-md"
          aria-label="Back to top"
        >
          <span className="relative inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-blue-400/90 to-violet-500/80 text-[11px] font-semibold text-neutral-950 shadow-[0_0_0_1px_rgba(255,255,255,0.08)]">
            J
          </span>
          <span className="text-neutral-200 group-hover:text-white transition-colors">
            {SITE.name}
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3 py-1.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70 rounded-md ${
                  isActive ? "text-white" : "text-neutral-400 hover:text-neutral-100"
                }`}
              >
                {link.label}
                <span
                  aria-hidden
                  className={`pointer-events-none absolute inset-x-3 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-blue-400 to-transparent transition-opacity ${
                    isActive ? "opacity-100" : "opacity-0"
                  }`}
                />
              </a>
            );
          })}
        </div>

        <a
          href={SITE.resumeHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-neutral-200 hover:bg-white/[0.08] hover:border-white/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
        >
          Résumé
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </nav>
  );
}
