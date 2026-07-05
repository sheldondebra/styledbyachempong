import { SOCIAL } from "@/lib/social";

export function SocialMarquee() {
  const items = [
    SOCIAL.instagram.handle,
    "Bespoke & Custom Made",
    SOCIAL.tiktok.handle,
    "#StyleInnovator",
    "Unisex Fashion",
    "Styled by Acheampong",
  ];

  return (
    <section className="overflow-hidden border-b border-border bg-foreground py-3.5">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="mx-10 text-[11px] font-medium uppercase tracking-[0.25em] text-white/70"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
