import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { ABOUT_IMAGES, ABOUT_STATS } from "@/lib/about";

export function EditorialIntro() {
  return (
    <section className="border-y border-border bg-background">
      <div className="mx-auto grid max-w-7xl lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col justify-center px-6 py-14 lg:order-1 lg:px-12 lg:py-20 xl:px-16">
          <Reveal>
            <SectionLabel>Our philosophy</SectionLabel>
            <h2 className="mt-4 font-serif text-3xl font-light leading-[1.12] tracking-tight md:text-4xl lg:text-[2.75rem]">
              Where trendsetting
              <br className="hidden sm:block" />
              meets tradition
            </h2>
            <p className="mt-6 max-w-md text-[15px] leading-[1.75] text-muted">
              Tailoring dreams into reality. Each collection celebrates
              precision, passion and timeless style — designed for those who
              value substance as much as silhouette.
            </p>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-border py-6 max-w-md">
              {ABOUT_STATS.map((stat) => (
                <div key={stat.label}>
                  <dt className="font-serif text-lg font-light tracking-tight md:text-xl">
                    {stat.value}
                  </dt>
                  <dd className="mt-1 text-[11px] uppercase tracking-[0.14em] text-muted">
                    {stat.label}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="/about" variant="outline">
                Our story
              </Button>
              <Link
                href="/bespoke"
                className="group inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-muted transition-colors hover:text-foreground"
              >
                Bespoke atelier
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </Reveal>
        </div>

        <div className="relative min-h-[340px] sm:min-h-[400px] lg:order-2 lg:min-h-[560px]">
          <Image
            src={ABOUT_IMAGES.philosophy}
            alt="Styled by Acheampong — bespoke fashion editorial"
            fill
            className="object-cover object-[center_20%]"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-transparent via-transparent to-background/10 lg:to-background/25" />
        </div>
      </div>
    </section>
  );
}
