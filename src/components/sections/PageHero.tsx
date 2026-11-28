import { Breadcrumb, type BreadcrumbItem } from "@/components/ui/Breadcrumb";
import { Container } from "@/components/ui/Container";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description?: string;
  breadcrumbs: BreadcrumbItem[];
  note?: string;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  note,
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-navy-onyx pb-16 pt-32 text-white-pure sm:pb-20 sm:pt-40 lg:pb-24 lg:pt-44">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_15%,rgba(181,139,67,0.14),transparent_55%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-gold-primary/45 to-transparent"
      />

      <Container className="relative">
        <Breadcrumb items={breadcrumbs} theme="dark" />

        <div className="mt-8 max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
            <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-champagne">
              {eyebrow}
            </span>
          </div>

          <h1 className="font-serif text-3xl font-medium leading-[1.15] tracking-[-0.015em] text-white-pure sm:text-5xl lg:text-[3.25rem]">
            {title}
          </h1>

          {description && (
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-gold-soft/85 sm:text-lg">
              {description}
            </p>
          )}

          {note && (
            <p className="mt-6 inline-block border border-gold-champagne/25 bg-navy-primary/60 px-3.5 py-1.5 text-xs tracking-wide text-gold-champagne">
              {note}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
