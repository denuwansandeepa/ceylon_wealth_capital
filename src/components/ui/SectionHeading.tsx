import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  theme?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  theme = "light",
  className,
}: SectionHeadingProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow && (
        <div
          className={cn(
            "mb-4 flex items-center gap-3",
            align === "center" && "justify-center"
          )}
        >
          <span
            aria-hidden="true"
            className="h-px w-8 bg-gold-primary"
          />
          <span
            className={cn(
              "text-xs font-medium uppercase tracking-[0.22em]",
              isDark ? "text-gold-champagne" : "text-gold-primary"
            )}
          >
            {eyebrow}
          </span>
        </div>
      )}

      <h2
        className={cn(
          "font-serif text-3xl font-medium leading-[1.18] tracking-[-0.015em] sm:text-4xl lg:text-[2.65rem]",
          isDark ? "text-white-pure" : "text-navy-primary"
        )}
      >
        {title}
      </h2>

      {description && (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            isDark ? "text-gold-soft/85" : "text-text-slate"
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
