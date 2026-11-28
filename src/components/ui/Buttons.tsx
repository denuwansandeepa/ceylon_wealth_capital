import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  theme?: "light" | "dark";
  showArrow?: boolean;
}

export function PrimaryButton({
  href,
  children,
  className,
  theme = "light",
  showArrow = true,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-3 px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300",
        theme === "dark"
          ? "bg-gold-primary text-white-pure hover:bg-gold-champagne hover:text-navy-onyx"
          : "bg-navy-primary text-white-pure hover:bg-navy-onyx",
        className
      )}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}

export function SecondaryButton({
  href,
  children,
  className,
  theme = "light",
  showArrow = false,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center justify-center gap-3 border px-7 py-3.5 text-sm font-medium tracking-wide transition-all duration-300",
        theme === "dark"
          ? "border-gold-champagne/40 text-white-pure hover:border-gold-champagne hover:bg-white-pure/5"
          : "border-navy-primary/25 text-navy-primary hover:border-navy-primary hover:bg-navy-primary/5",
        className
      )}
    >
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </Link>
  );
}
