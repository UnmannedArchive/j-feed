import { SITE } from "@/lib/content";
import { ArrowDown } from "@/lib/icons";

export function Hero() {
  return (
    <section className="relative min-h-[92vh] flex items-center overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[60vh] w-[80vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(59,130,246,0.18),transparent_55%)]" />
        <div className="absolute bottom-0 right-0 h-[40vh] w-[40vw] bg-[radial-gradient(ellipse_at_bottom_right,rgba(139,92,246,0.14),transparent_60%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />
      </div>

      <div className="relative max-w-5xl mx-auto px-6 pt-24 pb-16 w-full">
        <div className="space-y-7">
          {SITE.availability.active ? (
            <div className="animate-fade-in-up inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] py-1 pl-2 pr-3.5 text-xs font-medium text-emerald-300">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
              {SITE.availability.label}
            </div>
          ) : null}

          <p className="animate-fade-in-up animation-delay-100 text-sm font-medium tracking-wide text-blue-400">
            Hey, I&apos;m
          </p>

          <h1 className="animate-fade-in-up animation-delay-200 text-6xl sm:text-8xl font-semibold tracking-[-0.03em] leading-[0.95]">
            {SITE.name}
            <span className="font-serif italic font-normal text-neutral-400">.</span>
          </h1>

          <p className="animate-fade-in-up animation-delay-300 max-w-xl text-lg sm:text-xl leading-relaxed text-neutral-400">
            Developer and builder studying at{" "}
            <span className="text-neutral-100">USC</span>. I love crafting{" "}
            <span className="font-serif italic text-neutral-200">thoughtful</span>{" "}
            products that make a real impact.
          </p>

          <div className="animate-fade-in-up animation-delay-400 flex flex-wrap gap-3 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-neutral-950 transition-all hover:bg-neutral-200 hover:shadow-[0_0_0_4px_rgba(255,255,255,0.08)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-neutral-950"
            >
              View work
              <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.02] px-5 py-2.5 text-sm font-medium text-neutral-200 transition-all hover:border-white/20 hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
            >
              Get in touch
            </a>
          </div>
        </div>

        <div
          aria-hidden
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 animate-fade-in animation-delay-700 sm:block"
        >
          <div className="flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-neutral-600">
            Scroll
            <span className="relative flex h-8 w-px overflow-hidden bg-neutral-800">
              <span className="absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-neutral-400 to-transparent animate-[scroll-hint_2.4s_ease-in-out_infinite]" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
