import { EXPERIENCE } from "@/lib/content";
import { ArrowUpRight } from "@/lib/icons";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 py-28 max-w-5xl mx-auto px-6">
      <Reveal>
        <SectionHeading eyebrow="Experience" title="Where I've worked." />
      </Reveal>

      <ol className="relative border-l border-white/[0.06] pl-8 sm:pl-10">
        {EXPERIENCE.map((exp, i) => (
          <Reveal as="li" key={exp.role + exp.company} delay={i * 90} className="relative pb-12 last:pb-0">
            <span
              aria-hidden
              className="absolute -left-[calc(0.5rem+1px)] top-1.5 flex h-4 w-4 items-center justify-center"
            >
              <span className="absolute inset-0 rounded-full bg-blue-400/10" />
              <span className="relative h-2 w-2 rounded-full bg-blue-400 shadow-[0_0_0_3px_rgba(59,130,246,0.15)]" />
            </span>

            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="space-y-1.5">
                <div className="text-xs font-medium uppercase tracking-[0.14em] text-neutral-500">
                  {exp.period}
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-neutral-100">
                  {exp.role}
                </h3>
                <div className="text-sm text-neutral-400">
                  {exp.companyHref ? (
                    <a
                      href={exp.companyHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/company inline-flex items-center gap-1 text-neutral-300 hover:text-white transition-colors"
                    >
                      {exp.company}
                      <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover/company:opacity-100" />
                    </a>
                  ) : (
                    exp.company
                  )}
                </div>
              </div>
            </div>

            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-neutral-400">
              {exp.description}
            </p>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
