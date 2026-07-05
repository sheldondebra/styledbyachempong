import { cn } from "@/lib/utils";

type CategoryIconProps = {
  type: "tops" | "pants" | "kaftans" | "trousers";
  className?: string;
};

export function CategoryIcon({ type, className }: CategoryIconProps) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    className: cn("h-6 w-6", className),
    stroke: "currentColor",
    strokeWidth: 1,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };

  switch (type) {
    case "tops":
      return (
        <svg {...props} aria-hidden>
          <path d="M8 4h8l2 3v2l-3 1.5V20h-6V10.5L6 9V7l2-3z" />
          <path d="M9 4V3a3 3 0 0 1 6 0v1" />
        </svg>
      );
    case "pants":
      return (
        <svg {...props} aria-hidden>
          <path d="M8 4h8v2l-1 12h-3l-1-7-1 7h-3L8 6V4z" />
          <path d="M12 6v2" />
        </svg>
      );
    case "kaftans":
      return (
        <svg {...props} aria-hidden>
          <path d="M12 3v2" />
          <path d="M9 5h6" />
          <path d="M7 8h10l-1.5 13h-7L7 8z" />
          <path d="M12 8v13" />
          <path d="M7 11h10" />
        </svg>
      );
    case "trousers":
      return (
        <svg {...props} aria-hidden>
          <path d="M8.5 4h7v2.5l-.75 11.5h-2.5l-.75-6.5-.75 6.5H8.25L7.5 6.5V4z" />
          <path d="M12 6.5v3" />
        </svg>
      );
  }
}
