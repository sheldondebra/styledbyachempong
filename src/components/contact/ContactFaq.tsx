"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { CONTACT_FAQ } from "@/lib/contact";
import { cn } from "@/lib/utils";

export function ContactFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="border border-border bg-surface/20 p-6 md:p-8">
      <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-muted">
        Common questions
      </p>
      <h2 className="mt-2 font-serif text-xl font-light tracking-tight">
        Before you write
      </h2>

      <ul className="mt-6 divide-y divide-border">
        {CONTACT_FAQ.map((item, index) => {
          const open = openIndex === index;
          return (
            <li key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIndex(open ? null : index)}
                aria-expanded={open}
                className="flex w-full items-start justify-between gap-4 py-4 text-left"
              >
                <span className="text-[14px] font-medium leading-snug">
                  {item.question}
                </span>
                <ChevronDown
                  className={cn(
                    "mt-0.5 h-4 w-4 shrink-0 text-muted transition-transform duration-300",
                    open && "rotate-180"
                  )}
                  strokeWidth={1.5}
                />
              </button>
              <div
                className={cn(
                  "grid transition-[grid-template-rows] duration-300 ease-out",
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                )}
              >
                <div className="overflow-hidden">
                  <p className="pb-4 text-[13px] leading-relaxed text-muted">
                    {item.answer}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
