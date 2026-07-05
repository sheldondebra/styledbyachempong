"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

type AccordionItem = {
  id: string;
  title: string;
  content: React.ReactNode;
};

type ProductAccordionsProps = {
  description: string;
  productName: string;
};

export function ProductAccordions({
  description,
  productName,
}: ProductAccordionsProps) {
  const [openId, setOpenId] = useState("details");

  const items: AccordionItem[] = [
    {
      id: "details",
      title: "Product details",
      content: (
        <div className="space-y-4 text-[14px] leading-relaxed text-muted">
          <p>{description}</p>
          <ul className="list-inside list-disc space-y-1.5">
            <li>Custom-made to order in our Accra studio</li>
            <li>Premium fabric with hand-finished seams</li>
            <li>Unisex styling — tailored fit available on request</li>
            <li>Each {productName} piece is crafted with intention</li>
          </ul>
        </div>
      ),
    },
    {
      id: "shipping",
      title: "Shipping & returns",
      content: (
        <div className="space-y-3 text-[14px] leading-relaxed text-muted">
          <p>
            Orders ship within 2–4 business days across Ghana. International
            shipping is available — contact us for a quote.
          </p>
          <p>
            Free delivery on orders of 3 or more items. Returns accepted within
            14 days for unworn pieces in original condition.
          </p>
        </div>
      ),
    },
    {
      id: "size",
      title: "Size guide",
      content: (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[280px] text-left text-[13px]">
            <thead>
              <tr className="border-b border-border text-[11px] uppercase tracking-[0.08em] text-muted">
                <th className="py-2 pr-4 font-medium">Size</th>
                <th className="py-2 pr-4 font-medium">Bust (cm)</th>
                <th className="py-2 pr-4 font-medium">Waist (cm)</th>
                <th className="py-2 font-medium">Hips (cm)</th>
              </tr>
            </thead>
            <tbody className="text-muted">
              {[
                ["XS", "78–82", "60–64", "86–90"],
                ["S", "83–87", "65–69", "91–95"],
                ["M", "88–92", "70–74", "96–100"],
                ["L", "93–97", "75–79", "101–105"],
                ["XL", "98–102", "80–84", "106–110"],
              ].map(([size, bust, waist, hips]) => (
                <tr key={size} className="border-b border-border/60">
                  <td className="py-2.5 pr-4 font-medium text-foreground">{size}</td>
                  <td className="py-2.5 pr-4">{bust}</td>
                  <td className="py-2.5 pr-4">{waist}</td>
                  <td className="py-2.5">{hips}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 text-[13px] leading-relaxed text-muted">
            Need a bespoke fit?{" "}
            <a href="/contact" className="text-foreground underline-offset-2 hover:underline">
              Contact us
            </a>{" "}
            with your measurements before ordering.
          </p>
        </div>
      ),
    },
    {
      id: "care",
      title: "Care instructions",
      content: (
        <ul className="list-inside list-disc space-y-2 text-[14px] leading-relaxed text-muted">
          <li>Dry clean or hand wash in cold water</li>
          <li>Do not bleach; lay flat to dry away from direct sunlight</li>
          <li>Iron on low heat with a pressing cloth</li>
          <li>Store on a padded hanger to preserve shape</li>
        </ul>
      ),
    },
  ];

  return (
    <div className="divide-y divide-border border-y border-border">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div key={item.id}>
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between py-5 text-left transition-colors hover:text-foreground"
            >
              <span className="text-[13px] font-medium uppercase tracking-[0.08em]">
                {item.title}
              </span>
              <ChevronDown
                className={cn(
                  "h-4 w-4 shrink-0 text-muted transition-transform duration-300",
                  isOpen && "rotate-180"
                )}
                strokeWidth={1.5}
              />
            </button>
            <div
              className={cn(
                "grid transition-[grid-template-rows] duration-300 ease-out",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
              )}
            >
              <div className="overflow-hidden">
                <div className="pb-5">{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
