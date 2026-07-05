"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { HERO_SLIDES, SOCIAL } from "@/lib/social";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { cn } from "@/lib/utils";

const INTERVAL_MS = 5500;

export function Hero() {
  const [active, setActive] = useState(0);
  const [prevActive, setPrevActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);
  const activeRef = useRef(0);

  const goTo = useCallback((index: number) => {
    const next = (index + HERO_SLIDES.length) % HERO_SLIDES.length;
    setPrevActive(activeRef.current);
    activeRef.current = next;
    setActive(next);
    setProgress(0);
  }, []);

  const next = useCallback(() => goTo(active + 1), [active, goTo]);
  const prev = useCallback(() => goTo(active - 1), [active, goTo]);

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
    const nextIndex = (active + 1) % HERO_SLIDES.length;
    const preload = new window.Image();
    preload.src = HERO_SLIDES[nextIndex].image;
  }, [active]);

  useEffect(() => {
    if (paused) return;

    const tick = 50;
    const id = window.setInterval(() => {
      setProgress((p) => {
        const nextP = p + tick / INTERVAL_MS;
        if (nextP >= 1) {
          setPrevActive(activeRef.current);
          const nextIndex = (activeRef.current + 1) % HERO_SLIDES.length;
          activeRef.current = nextIndex;
          setActive(nextIndex);
          return 0;
        }
        return nextP;
      });
    }, tick);

    return () => window.clearInterval(id);
  }, [paused]);

  const visibleSlides = new Set([active, prevActive]);

  return (
    <section
      className="relative min-h-[92vh] overflow-hidden bg-neutral-950 pt-[var(--site-header-h,4rem)]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slideshow — only mount active + previous slide to avoid compositing flicker */}
      {HERO_SLIDES.map((slide, index) => {
        if (!visibleSlides.has(index)) return null;

        return (
        <div
          key={slide.image}
          className={cn(
            "absolute inset-0 transition-opacity duration-[1400ms] ease-out will-change-[opacity]",
            index === active ? "opacity-100" : "opacity-0 pointer-events-none"
          )}
          aria-hidden={index !== active}
        >
          <Image
            src={slide.image}
            alt={slide.alt}
            fill
            priority={index === 0}
            className={cn(
              "object-cover transition-transform duration-[8000ms] ease-out",
              index === active ? "scale-[1.03]" : "scale-100"
            )}
            style={{ objectPosition: slide.objectPosition }}
            sizes="100vw"
          />
        </div>
        );
      })}

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/15" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20" />

      {/* Content */}
      <div className="relative mx-auto flex min-h-[calc(92vh-4rem)] max-w-7xl items-end px-6 pb-20 lg:min-h-[calc(92vh-72px)] lg:items-center lg:px-10 lg:pb-0">
        <div className="max-w-xl animate-fade-up">
          <SectionLabel className="text-white/60">New Season</SectionLabel>
          <h1 className="mt-5 font-serif text-[2.75rem] font-light leading-[1.08] tracking-tight text-white md:text-6xl lg:text-7xl">
            Elevating style with every stitch
          </h1>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-white/75">
            Unique unisex style — bespoke and custom-made pieces for the modern
            wardrobe.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button
              href="/shop"
              className="bg-white text-foreground hover:bg-white/90"
            >
              Shop Collection
            </Button>
            <Link
              href={SOCIAL.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-[13px] font-medium uppercase tracking-[0.08em] text-white/80 transition-colors hover:text-white"
            >
              {SOCIAL.instagram.handle}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>

      {/* Controls — bottom */}
      <div className="absolute inset-x-0 bottom-0 z-10 mx-auto max-w-7xl px-6 pb-8 lg:px-10">
        <div className="flex items-end justify-between gap-6">
          {/* Progress bars */}
          <div className="flex flex-1 gap-1.5">
            {HERO_SLIDES.map((slide, index) => (
              <button
                key={slide.image}
                type="button"
                onClick={() => goTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                className="group relative h-0.5 flex-1 overflow-hidden bg-white/20"
              >
                <span
                  className={cn(
                    "absolute inset-y-0 left-0 bg-white transition-all",
                    index === active ? "opacity-100" : "w-0 opacity-0",
                    index < active && "w-full opacity-60"
                  )}
                  style={
                    index === active
                      ? { width: `${progress * 100}%` }
                      : index < active
                        ? { width: "100%" }
                        : undefined
                  }
                />
              </button>
            ))}
          </div>

          {/* Nav + counter */}
          <div className="flex shrink-0 items-center gap-3">
            <span className="hidden text-[11px] tabular-nums tracking-[0.12em] text-white/50 sm:inline">
              {String(active + 1).padStart(2, "0")} /{" "}
              {String(HERO_SLIDES.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play slideshow" : "Pause slideshow"}
              className="flex h-9 w-9 items-center justify-center border border-white/25 text-white/70 transition-colors hover:border-white hover:text-white"
            >
              {paused ? (
                <Play className="h-3.5 w-3.5" fill="currentColor" />
              ) : (
                <Pause className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous slide"
              className="flex h-9 w-9 items-center justify-center border border-white/25 text-white/70 transition-colors hover:border-white hover:text-white"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next slide"
              className="flex h-9 w-9 items-center justify-center border border-white/25 text-white/70 transition-colors hover:border-white hover:text-white"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
