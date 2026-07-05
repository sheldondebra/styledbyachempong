import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { BRAND_IMAGES } from "@/lib/constants";

type AccountLoginLayoutProps = {
  children: React.ReactNode;
};

export function AccountLoginLayout({ children }: AccountLoginLayoutProps) {
  return (
    <section className="min-h-[calc(100vh-var(--site-header-h,4rem))] border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl lg:min-h-[calc(100vh-var(--site-header-h,4rem))] lg:grid-cols-2">
        <div className="relative hidden overflow-hidden bg-neutral-950 lg:block">
          <Image
            src={BRAND_IMAGES.editorialLavender}
            alt=""
            fill
            className="object-cover object-center opacity-80"
            sizes="50vw"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/35 to-black/20" />
          <div className="relative flex h-full flex-col justify-between p-10 xl:p-14">
            <Link
              href="/"
              className="text-[11px] font-medium uppercase tracking-[0.16em] text-white/50 transition-colors hover:text-white"
            >
              ← Back to shop
            </Link>
            <div className="max-w-md">
              <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-white/50">
                Styled by Acheampong
              </p>
              <h1 className="mt-4 font-serif text-4xl font-light leading-tight tracking-tight text-white xl:text-5xl">
                Your account, your style
              </h1>
              <p className="mt-4 text-[15px] leading-relaxed text-white/70">
                Sign in to track orders, earn rewards, and manage bespoke
                enquiries — no password required.
              </p>
              <ul className="mt-8 space-y-3 text-[13px] text-white/65">
                <li>· Order history & tracking</li>
                <li>· Acheampong Rewards points</li>
                <li>· Faster checkout next time</li>
              </ul>
            </div>
            <Link
              href="/shop"
              className="group inline-flex items-center gap-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-white/60 transition-colors hover:text-white"
            >
              Browse collection
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>

        <div className="flex flex-col justify-center px-6 py-14 sm:px-10 lg:px-12 lg:py-16 xl:px-16">
          <div className="mx-auto w-full max-w-md">{children}</div>
        </div>
      </div>
    </section>
  );
}
