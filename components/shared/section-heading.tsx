interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
}

export function SectionHeading({ eyebrow, title, subtitle }: SectionHeadingProps) {
  return (
    <div className="mb-10 md:mb-12">
      <p className="text-accent-highlight font-mono text-xs font-medium tracking-[0.06em] uppercase">
        {eyebrow}
      </p>
      <h2 className="text-ink-primary mt-2.5 max-w-3xl text-3xl leading-[1.16] font-semibold tracking-[-0.02em] md:text-[34px]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-ink-secondary mt-3 max-w-2xl text-base leading-[1.6] md:text-[17px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
