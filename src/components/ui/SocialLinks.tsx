import Link from "next/link";
import { cn } from "@/lib/utils";
import { SOCIAL } from "@/lib/social";

type SocialLinksProps = {
  className?: string;
  variant?: "default" | "light";
  size?: "sm" | "md";
};

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.75" fill="currentColor" stroke="none" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden
    >
      <path d="M16.5 3c.6 3.1 2.6 5.5 5.5 5.8v4.1c-2 0-3.9-.6-5.5-1.7v7.2c0 4.2-3.4 7.6-7.6 7.6S1.3 22.6 1.3 18.4s3.4-7.6 7.6-7.6c.4 0 .8 0 1.2.1v4.4c-.4-.2-.8-.3-1.2-.3-1.8 0-3.2 1.4-3.2 3.2s1.4 3.2 3.2 3.2 3.2-1.4 3.2-3.2V3h3.4z" />
    </svg>
  );
}

export function SocialLinks({
  className,
  variant = "default",
  size = "md",
}: SocialLinksProps) {
  const iconSize = size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]";
  const buttonSize = size === "sm" ? "h-9 w-9" : "h-10 w-10";

  const styles =
    variant === "light"
      ? "border-white/20 text-white hover:bg-white hover:text-foreground"
      : "border-border text-muted hover:border-foreground hover:text-foreground";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <Link
        href={SOCIAL.instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Follow on Instagram ${SOCIAL.instagram.handle}`}
        className={cn(
          "flex items-center justify-center rounded-full border transition-all duration-300",
          buttonSize,
          styles
        )}
      >
        <InstagramIcon className={iconSize} />
      </Link>
      <Link
        href={SOCIAL.tiktok.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Follow on TikTok ${SOCIAL.tiktok.handle}`}
        className={cn(
          "flex items-center justify-center rounded-full border transition-all duration-300",
          buttonSize,
          styles
        )}
      >
        <TikTokIcon className={iconSize} />
      </Link>
    </div>
  );
}

export function SocialHandles({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-x-6 gap-y-2 text-[13px]", className)}>
      <Link
        href={SOCIAL.instagram.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted transition-colors hover:text-foreground"
      >
        {SOCIAL.instagram.handle}
      </Link>
      <Link
        href={SOCIAL.tiktok.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-muted transition-colors hover:text-foreground"
      >
        {SOCIAL.tiktok.handle}
      </Link>
    </div>
  );
}
