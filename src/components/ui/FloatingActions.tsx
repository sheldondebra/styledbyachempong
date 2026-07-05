"use client";

import { CurrencySwitcher } from "@/components/ui/CurrencySwitcher";
import { FloatingWhatsApp } from "@/components/ui/FloatingWhatsApp";

export function FloatingActions() {
  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-0 z-[55] flex justify-end p-4 pb-[max(1rem,env(safe-area-inset-bottom))] max-lg:bottom-[4.5rem] sm:p-6 sm:max-lg:bottom-[4.5rem] lg:bottom-0"
      aria-label="Quick actions"
    >
      <div className="pointer-events-auto flex flex-col items-end gap-3">
        <CurrencySwitcher />
        <FloatingWhatsApp />
      </div>
    </div>
  );
}
