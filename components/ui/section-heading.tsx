type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
  centered?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  centered = false,
}: SectionHeadingProps) {
  return (
    <div className={centered ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="inline-flex rounded-full border border-accent-secondary/20 bg-white/6 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-accent-secondary">
        {eyebrow}
      </span>
      <h2 className="mt-5 font-display text-3xl leading-tight text-balance text-white md:text-5xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-muted-foreground md:text-lg">
        {description}
      </p>
    </div>
  );
}
