import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SecondaryButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Our Mission",
  description:
    "Discover the corporate mission and guiding purpose of Ceylon Wealth Capital (Pvt) Ltd.",
  path: "/mission",
});

export default function MissionPage() {
  const { mission } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={mission.eyebrow}
        title={mission.heading}
        description={mission.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Mission" },
        ]}
        note={mission.statementLabel}
      />

      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="border border-gold-primary/30 bg-navy-onyx p-8 text-white-pure sm:p-12 lg:col-span-6">
              <div className="mb-4 flex items-center gap-3">
                <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
                <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-champagne">
                  Proposed Mission Statement
                </span>
              </div>
              <blockquote className="mt-6 font-serif text-2xl font-medium leading-relaxed text-white-pure sm:text-3xl">
                &ldquo;{mission.statement}&rdquo;
              </blockquote>
              <p className="mt-8 border-t border-white-pure/10 pt-5 text-xs tracking-wide text-gold-champagne/80">
                {mission.statementLabel}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="flex flex-col justify-center lg:col-span-6">
              <SectionHeading
                eyebrow="Corporate Purpose"
                title={mission.purposeTitle}
              />
              <div className="mt-6 space-y-5 text-base leading-relaxed text-text-slate sm:text-lg">
                {mission.purposeParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-9 flex flex-wrap gap-4">
                <SecondaryButton href="/our-values" showArrow>
                  Explore Our Values
                </SecondaryButton>
                <SecondaryButton href="/our-approach" showArrow>
                  Discover Our Approach
                </SecondaryButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
