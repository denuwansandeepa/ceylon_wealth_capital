import Image from "next/image";
import { cn } from "@/lib/utils";

interface ImageCompositionProps {
  src: string;
  alt: string;
  aspect?: "landscape" | "portrait" | "square" | "wide";
  priority?: boolean;
  caption?: string;
  className?: string;
}

export function ImageComposition({
  src,
  alt,
  aspect = "landscape",
  priority = false,
  caption,
  className,
}: ImageCompositionProps) {
  const aspectClasses = {
    landscape: "aspect-[4/3]",
    portrait: "aspect-[4/5]",
    square: "aspect-square",
    wide: "aspect-[16/10]",
  }[aspect];

  return (
    <figure className={cn("relative", className)}>
      <div className="relative overflow-hidden border border-gold-primary/20 bg-navy-onyx p-2 sm:p-3">
        <div className={cn("relative w-full overflow-hidden", aspectClasses)}>
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px"
            className="object-cover transition-transform duration-700 hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-onyx/25 via-transparent to-transparent"
          />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 right-0 h-12 w-12 border-b-2 border-r-2 border-gold-primary/50"
        />
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs tracking-wide text-text-slate">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
