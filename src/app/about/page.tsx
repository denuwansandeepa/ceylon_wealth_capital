import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { ImageComposition } from "@/components/ui/ImageComposition";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "About Us",
  description:
    "Learn about Ceylon Wealth Capital (Pvt) Ltd., our corporate philosophy, commitment to transparency, and brand identity.",
  path: "/about",
});

export default function AboutPage() {
  const { about } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={about.eyebrow}
        title={about.heading}
        description={about.intro}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Who We Are */}
      <section className="bg-white-pure py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow="Corporate Profile"
                title={about.whoWeAreTitle}
              />
              <div className="mt-6 space-y-5 text-base leading-relaxed text-text-slate sm:text-lg">
                {about.whoWeAreParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <ImageComposition
                src={companyContent.homeIntro.image}
                alt={companyContent.homeIntro.imageAlt}
                aspect="landscape"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <Container>
        <SectionDivider variant="gold" />
      </Container>

      {/* Corporate Philosophy & Commitment */}
      <section className="bg-white-off py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <Reveal className="border border-grey-light bg-white-pure p-8 sm:p-12">
              <SectionHeading
                eyebrow="Philosophy"
                title={about.philosophyTitle}
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-text-slate">
                {about.philosophyParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="border border-grey-light bg-white-pure p-8 sm:p-12"
            >
              <SectionHeading
                eyebrow="Stewardship"
                title={about.commitmentTitle}
              />
              <div className="mt-6 space-y-4 text-base leading-relaxed text-text-slate">
                {about.commitmentParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-4 border-t border-grey-light pt-6">
                <SecondaryButton href="/vision" showArrow>
                  Our Vision
                </SecondaryButton>
                <SecondaryButton href="/mission" showArrow>
                  Our Mission
                </SecondaryButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Brand Identity Showcase */}
      <section className="bg-white-pure py-20 sm:py-24">
        <Container>
          <div className="grid items-center gap-12 border border-grey-light bg-white-off p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
            <Reveal className="flex justify-center lg:col-span-5">
              <div className="border border-gold-primary/25 bg-white-pure p-8 shadow-sm">
                <Image
                  src={companyContent.logoPath}
                  alt={companyContent.name}
                  width={260}
                  height={260}
                  className="h-auto w-52 object-contain sm:w-60"
                />
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <SectionHeading
                eyebrow="Brand Identity"
                title="Heritage, Discipline, and Forward Momentum."
                description="Our official emblem pairs deep navy—representing institutional stability and trust—with warm gold accents symbolising clarity of purpose and measured growth."
              />
              <div className="mt-8">
                <PrimaryButton href="/our-approach">
                  Explore Our Approach
                </PrimaryButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
