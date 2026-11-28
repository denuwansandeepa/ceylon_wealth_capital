import { Container } from "@/components/ui/Container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { companyContent } from "@/content/company";

interface CTASectionProps {
  eyebrow?: string;
  heading?: string;
  supportingText?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export function CTASection({
  eyebrow = companyContent.contactCta.eyebrow,
  heading = companyContent.contactCta.heading,
  supportingText = companyContent.contactCta.supportingText,
  primaryLabel = companyContent.contactCta.ctaLabel,
  primaryHref = companyContent.contactCta.ctaHref,
  secondaryLabel,
  secondaryHref,
}: CTASectionProps) {
  return (
    <section className="relative overflow-hidden bg-navy-primary py-20 text-white-pure sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_50%,rgba(181,139,67,0.12),transparent_50%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-primary/50 to-transparent"
      />

      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
              <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-champagne">
                {eyebrow}
              </span>
            </div>
            <h2 className="font-serif text-3xl font-medium leading-[1.18] tracking-[-0.015em] text-white-pure sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-gold-soft/85 sm:text-lg">
              {supportingText}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <PrimaryButton href={primaryHref} theme="dark">
              {primaryLabel}
            </PrimaryButton>
            {secondaryLabel && secondaryHref && (
              <SecondaryButton href={secondaryHref} theme="dark">
                {secondaryLabel}
              </SecondaryButton>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
