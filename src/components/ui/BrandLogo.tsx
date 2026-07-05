import Image from "next/image";
import {
  BRAND_LOGO,
  BRAND_LOGO_SYMBOL_SIZE,
  BRAND_LOGO_WORDMARK_SIZE,
} from "@/lib/brand";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  /** Use `light` on white/light backgrounds; `dark` on hero, footer, etc. */
  variant?: "light" | "dark";
  className?: string;
  priority?: boolean;
};

export function BrandLogo({
  variant = "light",
  className,
  priority = false,
}: BrandLogoProps) {
  if (variant === "light") {
    return (
      <Image
        src={BRAND_LOGO.symbol}
        alt="Styled by Acheampong"
        width={BRAND_LOGO_SYMBOL_SIZE.width}
        height={BRAND_LOGO_SYMBOL_SIZE.height}
        className={cn(
          "h-8 w-auto shrink-0 object-contain object-left sm:h-9",
          className
        )}
        priority={priority}
      />
    );
  }

  return (
    <Image
      src={BRAND_LOGO.wordmark}
      alt="Styled by Acheampong"
      width={BRAND_LOGO_WORDMARK_SIZE.width}
      height={BRAND_LOGO_WORDMARK_SIZE.height}
      className={cn(
        "h-8 w-auto shrink-0 object-contain object-left sm:h-9",
        className
      )}
      priority={priority}
    />
  );
}
