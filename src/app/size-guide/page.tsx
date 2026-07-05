import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  title: "Size Guide",
  description:
    "Sizing chart for Styled by Acheampong ready-to-wear and bespoke pieces. Measurements in centimetres — contact us for custom fit.",
  path: "/size-guide",
});

const SIZES = [
  ["XS", "78–82", "60–64", "86–90"],
  ["S", "83–87", "65–69", "91–95"],
  ["M", "88–92", "70–74", "96–100"],
  ["L", "93–97", "75–79", "101–105"],
  ["XL", "98–102", "80–84", "106–110"],
] as const;

export default function SizeGuidePage() {
  return (
    <>
      <PageHeader
        eyebrow="Customer care"
        title="Size guide"
        description="All measurements in centimetres. Bespoke pieces are tailored to your exact fit — contact us for a consultation."
      />
      <section className="mx-auto max-w-3xl px-6 py-12 lg:px-10 lg:py-16">
        <div className="overflow-x-auto border border-border">
          <table className="w-full min-w-[320px] text-left text-[14px]">
            <thead>
              <tr className="border-b border-border bg-surface/40 text-[11px] uppercase tracking-[0.08em] text-muted">
                <th className="px-5 py-3 font-medium">Size</th>
                <th className="px-5 py-3 font-medium">Bust</th>
                <th className="px-5 py-3 font-medium">Waist</th>
                <th className="px-5 py-3 font-medium">Hips</th>
              </tr>
            </thead>
            <tbody>
              {SIZES.map(([size, bust, waist, hips]) => (
                <tr key={size} className="border-b border-border last:border-b-0">
                  <td className="px-5 py-3.5 font-medium">{size}</td>
                  <td className="px-5 py-3.5 text-muted">{bust}</td>
                  <td className="px-5 py-3.5 text-muted">{waist}</td>
                  <td className="px-5 py-3.5 text-muted">{hips}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-8 text-[14px] leading-relaxed text-muted">
          Between sizes or ordering bespoke?{" "}
          <Link href="/contact" className="text-foreground underline-offset-4 hover:underline">
            Get in touch
          </Link>{" "}
          and we&apos;ll advise on fit before we cut your fabric.
        </p>
      </section>
    </>
  );
}
