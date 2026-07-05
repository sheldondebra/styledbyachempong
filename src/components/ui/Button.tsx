import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "default" | "sm";
  className?: string;
};

export function Button({
  href,
  children,
  variant = "primary",
  size = "default",
  className,
}: ButtonProps) {
  const variants = {
    primary:
      "bg-foreground text-background hover:bg-foreground/85",
    outline:
      "border border-foreground/15 text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
    ghost:
      "text-foreground underline-offset-4 hover:underline",
  };

  const sizes = {
    default: "px-7 py-3 text-[13px] tracking-[0.08em]",
    sm: "px-5 py-2.5 text-[12px] tracking-[0.06em]",
  };

  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center font-medium uppercase transition-all duration-300",
        variants[variant],
        sizes[size],
        className
      )}
    >
      {children}
    </Link>
  );
}
