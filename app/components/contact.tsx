"use client";

import { useState } from "react";
import { SITE, SOCIAL_LINKS } from "@/lib/content";
import { ArrowUpRight, Check, Copy, SocialIcons } from "@/lib/icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-28 max-w-5xl mx-auto px-6">
      <Reveal>
        <SectionHeading eyebrow="Contact" />
      </Reveal>

      <div className="grid gap-14 md:grid-cols-5">
        <Reveal className="md:col-span-3 space-y-6">
          <h3 className="text-4xl sm:text-5xl font-semibold tracking-[-0.02em] leading-[1.05]">
            Let&apos;s build something{" "}
            <span className="font-serif italic font-normal text-neutral-400">
              together.
            </span>
          </h3>
          <p className="max-w-lg text-[15px] leading-relaxed text-neutral-400">
            I&apos;m always open to new opportunities, collaborations, or just a
            good conversation. The fastest way to reach me is email.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href={`mailto:${SITE.email}`}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition-all hover:bg-neutral-200 hover:shadow-[0_0_0_4px_rgba(255,255,255,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              {SITE.email}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? "Email copied" : "Copy email"}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.02] px-4 py-2.5 text-sm font-medium text-neutral-300 transition-all hover:border-white/20 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </Reveal>

        <Reveal delay={120} className="md:col-span-2">
          <h4 className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
            Elsewhere
          </h4>
          <ul className="space-y-1">
            {SOCIAL_LINKS.map((link) => {
              const Icon = SocialIcons[link.icon];
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel={link.href.startsWith("mailto:") ? undefined : "me noopener noreferrer"}
                    className="group flex items-center justify-between gap-4 rounded-lg border border-transparent px-3 py-3 transition-all hover:border-white/[0.06] hover:bg-white/[0.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
                  >
                    <span className="flex items-center gap-3 text-sm text-neutral-300 group-hover:text-white transition-colors">
                      <Icon className="h-4 w-4 text-neutral-500 group-hover:text-neutral-200 transition-colors" />
                      {link.label}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-neutral-600 transition-all group-hover:text-neutral-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
