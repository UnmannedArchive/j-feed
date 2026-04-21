type Props = {
  eyebrow: string;
  title?: string;
  className?: string;
};

export function SectionHeading({ eyebrow, title, className = "" }: Props) {
  return (
    <div className={`mb-12 ${className}`}>
      <div className="flex items-center gap-3 mb-3">
        <span
          aria-hidden
          className="h-px w-8 bg-gradient-to-r from-blue-400/80 to-transparent"
        />
        <span className="text-xs font-medium tracking-[0.18em] uppercase text-blue-400">
          {eyebrow}
        </span>
      </div>
      {title ? (
        <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-100">
          {title}
        </h2>
      ) : null}
    </div>
  );
}
