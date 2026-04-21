"use client";

import Image from "next/image";
import { useCallback } from "react";
import { PROJECTS, type Project } from "@/lib/content";
import { ArrowUpRight, GitHub } from "@/lib/icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function Projects() {
  const featured = PROJECTS.find((p) => p.featured) ?? PROJECTS[0];
  const rest = PROJECTS.filter((p) => p !== featured);

  return (
    <section id="projects" className="scroll-mt-24 py-28 max-w-5xl mx-auto px-6">
      <Reveal>
        <SectionHeading eyebrow="Work" title="Selected projects." />
      </Reveal>

      <Reveal delay={80}>
        <FeaturedCard project={featured} />
      </Reveal>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {rest.map((project, i) => (
          <Reveal key={project.title} delay={120 + i * 80}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function useSpotlight() {
  return useCallback((e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  }, []);
}

function FeaturedCard({ project }: { project: Project }) {
  const onMouseMove = useSpotlight();

  return (
    <article
      onMouseMove={onMouseMove}
      className="spotlight group relative overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-b from-white/[0.04] to-white/[0.01] transition-colors hover:border-white/15"
    >
      <div className="grid gap-0 md:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden border-b border-white/[0.06] md:border-b-0 md:border-r md:aspect-auto">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          ) : (
            <PlaceholderArt />
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 p-7 sm:p-9">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-blue-400/10 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-blue-300">
                Featured
              </span>
              <span className="text-xs text-neutral-500">{project.year}</span>
            </div>
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-50">
              {project.title}
            </h3>
            <p className="text-[15px] leading-relaxed text-neutral-400">
              {project.description}
            </p>
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-0.5 text-[11px] text-neutral-400"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          <ProjectLinks project={project} />
        </div>
      </div>
    </article>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const onMouseMove = useSpotlight();

  return (
    <article
      onMouseMove={onMouseMove}
      className="spotlight group relative flex h-full flex-col rounded-xl border border-white/[0.06] bg-white/[0.02] p-6 transition-colors hover:border-white/15"
    >
      <div className="mb-4 flex items-start justify-between gap-4">
        <h3 className="text-lg font-semibold tracking-tight text-neutral-100 transition-colors group-hover:text-white">
          {project.title}
        </h3>
        <span className="shrink-0 text-xs text-neutral-500">{project.year}</span>
      </div>

      <p className="mb-5 flex-1 text-sm leading-relaxed text-neutral-400">
        {project.description}
      </p>

      <ul className="mb-5 flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 text-[11px] text-neutral-400"
          >
            {tag}
          </li>
        ))}
      </ul>

      <ProjectLinks project={project} compact />
    </article>
  );
}

function ProjectLinks({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? "" : "border-t border-white/[0.05] pt-5"
      }`}
    >
      {project.liveHref ? (
        <a
          href={project.liveHref}
          target="_blank"
          rel="noopener noreferrer"
          className="group/link inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-neutral-100 transition-all hover:bg-white/10 hover:border-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
        >
          Live
          <ArrowUpRight className="h-3 w-3 transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
        </a>
      ) : null}
      {project.repoHref ? (
        <a
          href={project.repoHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-neutral-400 transition-colors hover:text-neutral-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
          aria-label={`${project.title} source code`}
        >
          <GitHub className="h-3.5 w-3.5" />
          Source
        </a>
      ) : null}
    </div>
  );
}

function PlaceholderArt() {
  return (
    <div
      aria-hidden
      className="relative h-full w-full bg-neutral-950"
      style={{
        backgroundImage:
          "radial-gradient(circle at 30% 30%, rgba(59,130,246,0.25), transparent 55%), radial-gradient(circle at 70% 70%, rgba(139,92,246,0.22), transparent 55%)",
      }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:28px_28px]" />
    </div>
  );
}
