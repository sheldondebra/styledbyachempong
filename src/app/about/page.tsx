import type { Metadata } from "next";
import {
  AboutCeoSection,
  AboutCta,
  AboutHero,
  AboutStats,
  AboutStatsBar,
  AboutStorySection,
} from "@/components/about/AboutSections";
import { SocialHandles, SocialLinks } from "@/components/ui/SocialLinks";
import { ABOUT_STORY, CEO } from "@/lib/about";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "About Us",
  description: `Meet ${CEO.name}, founder of ${CEO.studio}. ${ABOUT_STORY.intro.slice(0, 140)}…`,
  path: "/about",
  image: "/images/about/acheampong-studio.png",
  imageAlt: `${CEO.name} — fashion designer and founder of Styled by Acheampong`,
  keywords: [
    "Acheampong fashion designer",
    "Ghana fashion CEO",
    "Styled by Acheampong story",
    "bespoke designer Accra",
    "Acheampong Clothings",
    "Ghanaian fashion brand",
  ],
});

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStats />
      <AboutStatsBar />
      <AboutCeoSection />
      <AboutStorySection />

      <section className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-10 lg:flex-row lg:items-center lg:px-10">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.14em] text-muted">
              Follow the studio
            </p>
            <SocialLinks className="mt-4" />
          </div>
          <SocialHandles />
        </div>
      </section>

      <AboutCta />
    </>
  );
}
