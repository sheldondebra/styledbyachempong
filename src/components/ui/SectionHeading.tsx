type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
}: SectionHeadingProps) {
  return (
    <div
      className={`space-y-4 ${align === "center" ? "text-center mx-auto max-w-2xl" : ""}`}
    >
      {eyebrow && (
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-muted">
          {eyebrow}
        </p>
      )}
      <h2 className="font-serif text-4xl font-light leading-tight tracking-tight md:text-5xl lg:text-6xl">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm leading-relaxed text-muted md:text-base">
          {subtitle}
        </p>
      )}
    </div>
  );
}
