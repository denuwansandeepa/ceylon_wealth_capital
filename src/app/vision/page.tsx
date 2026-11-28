import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageComposition } from "@/components/ui/ImageComposition";
import { SecondaryButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Our Vision",
  description:
    "Explore the forward-looking vision and long-term corporate perspective of Ceylon Wealth Capital (Pvt) Ltd.",
  path: "/vision",
});

export default function VisionPage() {
  const { vision } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={vision.eyebrow}
        title={vision.heading}
        description={vision.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Vision" },
        ]}
        note={vision.statementLabel}
      />

      {/* Official Vision Statement Area */}
      <section className="bg-white-pure py-20 sm:py-28">
        <Container size="narrow">
          <Reveal className="border-y border-gold-primary/40 py-12 text-center sm:py-16">
            <p className="text-xs font-medium uppercase tracking-[0.22em] text-gold-primary">
              Proposed Vision Statement
            </p>
            <blockquote className="mt-6 font-serif text-2xl font-medium italic leading-relaxed text-navy-primary sm:text-3xl lg:text-4xl">
              &ldquo;{vision.statement}&rdquo;
            </blockquote>
            <p className="mt-6 text-xs tracking-wide text-text-slate">
              {vision.statementLabel}
            </p>
          </Reveal>
        </Container>
      </section>

      {/* Supporting Perspective & Visual */}
      <section className="bg-white-off py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <ImageComposition
                src={vision.image}
                alt={vision.imageAlt}
                aspect="wide"
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <SectionHeading
                eyebrow="Long-Term Outlook"
                title={vision.supportingTitle}
              />
              <div className="mt-6 space-y-5 text-base leading-relaxed text-text-slate sm:text-lg">
                {vision.supportingParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <SecondaryButton href="/mission" showArrow>
                  Read Our Mission
                </SecondaryButton>
                <SecondaryButton href="/our-values" showArrow>
                  Our Values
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
