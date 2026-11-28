import { cn } from "@/lib/utils";

interface SectionDividerProps {
  className?: string;
  variant?: "gold" | "subtle";
}

export function SectionDivider({
  className,
  variant = "subtle",
}: SectionDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "h-px w-full",
        variant === "gold"
          ? "bg-gradient-to-r from-gold-primary/60 via-gold-champagne/40 to-transparent"
          : "bg-grey-light",
        className
      )}
    />
  );
}
