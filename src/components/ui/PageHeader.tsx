type PageHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section className="border-b border-border bg-surface pt-28 pb-14 md:pt-36 md:pb-18">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {eyebrow && (
          <p className="text-sm text-accent">{eyebrow}</p>
        )}
        <h1 className="mt-3 font-serif text-4xl font-light tracking-tight md:text-5xl">
          {title}
        </h1>
        {description && (
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted md:text-base">
            {description}
          </p>
        )}
      </div>
    </section>
  );
}
