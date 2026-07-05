import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_INTRO, JOURNAL_TOPICS } from "@/lib/journal-seo";

export function JournalIntro() {
  return (
    <section className="border-b border-border bg-surface/40">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10 lg:py-16">
        <p className="max-w-3xl text-[15px] leading-[1.8] text-muted md:text-base">
          <span className="text-foreground">{JOURNAL_INTRO.lead}</span>{" "}
          {JOURNAL_INTRO.paragraphs.join(" ")}
        </p>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {JOURNAL_TOPICS.map((topic) => (
            <Link
              key={topic.href}
              href={topic.href}
              className="group flex flex-col justify-between border border-border bg-background p-5 transition-colors hover:border-foreground/20 hover:bg-surface/30"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-foreground">
                  {topic.label}
                </p>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-foreground"
                  strokeWidth={1.5}
                />
              </div>
              <p className="mt-3 text-[13px] leading-relaxed text-muted">
                {topic.description}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
