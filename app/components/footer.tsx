import { SITE, SOCIAL_LINKS } from "@/lib/content";
import { SocialIcons } from "@/lib/icons";

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-neutral-500">
        <span>
          &copy; {new Date().getFullYear()} {SITE.fullName}. Built with Next.js &
          deployed on Vercel.
        </span>
        <div className="flex items-center gap-1">
          {SOCIAL_LINKS.map((link) => {
            const Icon = SocialIcons[link.icon];
            return (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("mailto:") ? undefined : "_blank"}
                rel={
                  link.href.startsWith("mailto:")
                    ? undefined
                    : "me noopener noreferrer"
                }
                aria-label={link.label}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md text-neutral-500 transition-colors hover:text-neutral-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400/70"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
