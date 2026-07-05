import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { BRAND_IMAGES } from "@/lib/constants";

export function StyleQuiz() {
  return (
    <section className="section-padding mx-auto max-w-7xl px-6 lg:px-10">
      <Reveal>
        <div className="grid items-center gap-12 border border-border lg:grid-cols-2 lg:gap-0">
          <div className="relative aspect-square lg:aspect-auto lg:min-h-[480px]">
            <Image
              src={BRAND_IMAGES.kaftans}
              alt="Royal blue fringe dress — Styled by Acheampong"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>

          <div className="px-6 py-4 lg:p-16">
            <SectionLabel>Personal Styling</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl font-light tracking-tight md:text-4xl">
              Find your perfect fit
            </h2>
            <p className="mt-5 text-[15px] leading-[1.7] text-muted">
              Answer a few questions and we&apos;ll curate pieces matched to your
              style, fit preferences and occasion — from everyday essentials to
              evening statements.
            </p>
            <div className="mt-8">
              <Button href="/shop">Start Style Quiz</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
