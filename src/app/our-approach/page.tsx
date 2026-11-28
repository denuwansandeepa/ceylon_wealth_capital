import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ImageComposition } from "@/components/ui/ImageComposition";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Our Approach",
  description:
    "Discover the disciplined, context-first corporate approach of Ceylon Wealth Capital (Pvt) Ltd.",
  path: "/our-approach",
});

export default function OurApproachPage() {
  const { approach } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={approach.eyebrow}
        title={approach.heading}
        description={approach.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Approach" },
        ]}
      />

      {/* Visual Storytelling Intro */}
      <section className="bg-white-pure py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Methodology"
                title="Clarity Before Action. Continuity Beyond Day One."
                description="We approach every corporate conversation with patience and structure—valuing thorough understanding over hasty conclusions."
              />
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <ImageComposition
                src={companyContent.approachPreview.image}
                alt={companyContent.approachPreview.imageAlt}
                aspect="landscape"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Four Approach Pillars */}
      <section className="border-t border-grey-light bg-white-off py-20 sm:py-28">
        <Container>
          <div className="grid gap-8 md:grid-cols-2">
            {approach.pillars.map((pillar, index) => (
              <Reveal
                key={pillar.id}
                delay={index * 0.08}
                className="border border-grey-light bg-white-pure p-8 sm:p-10"
              >
                <div className="flex items-center justify-between border-b border-grey-light pb-5">
                  <span className="font-serif text-3xl text-gold-primary">
                    {pillar.number}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.18em] text-text-slate">
                    {pillar.principle}
                  </span>
                </div>
                <h2 className="mt-6 font-serif text-2xl font-medium text-navy-primary">
                  {pillar.title}
                </h2>
                <p className="mt-4 text-base leading-relaxed text-text-slate">
                  {pillar.description}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
