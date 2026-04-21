import { NOW, SITE, SKILLS } from "@/lib/content";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 py-28 max-w-5xl mx-auto px-6">
      <Reveal>
        <SectionHeading eyebrow="About" title="A little about me." />
      </Reveal>

      <div className="grid md:grid-cols-5 gap-12 md:gap-16">
        <Reveal className="md:col-span-3 space-y-5 text-[15px] leading-[1.7] text-neutral-400">
          <p>
            I&apos;m a student at the{" "}
            <span className="text-neutral-200">University of Southern California</span>{" "}
            with a passion for building software that solves real problems. I enjoy
            working across the stack — from crafting pixel-perfect interfaces to
            designing robust backend systems.
          </p>
          <p>
            Outside of coding, I&apos;m involved with{" "}
            <a
              href="https://lavalab.co"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 underline decoration-neutral-700 decoration-1 underline-offset-4 transition-colors hover:text-white hover:decoration-neutral-400"
            >
              LavaLab
            </a>
            , USC&apos;s student-run product incubator, where I collaborate with
            designers, PMs, and other engineers to ship products from zero to one.
          </p>

          <div className="pt-2">
            <h3 className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
              Currently
            </h3>
            <ul className="space-y-2">
              {NOW.map((line) => (
                <li
                  key={line}
                  className="flex gap-3 text-[15px] text-neutral-300"
                >
                  <span
                    aria-hidden
                    className="mt-[0.65rem] h-1 w-1 shrink-0 rounded-full bg-blue-400/80"
                  />
                  {line}
                </li>
              ))}
            </ul>
          </div>

          <p className="pt-2 text-sm text-neutral-500">
            Based in {SITE.location}.
          </p>
        </Reveal>

        <Reveal delay={120} className="md:col-span-2 space-y-6">
          <h3 className="text-xs font-medium uppercase tracking-[0.18em] text-neutral-500">
            Toolkit
          </h3>
          <dl className="space-y-5">
            {SKILLS.map((group) => (
              <div key={group.category}>
                <dt className="mb-2 text-[11px] uppercase tracking-[0.16em] text-neutral-600">
                  {group.category}
                </dt>
                <dd className="flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 text-xs font-medium text-neutral-300 transition-colors hover:border-white/15 hover:bg-white/[0.05] hover:text-white"
                    >
                      {item}
                    </span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
