import Link from "next/link";
import { ArrowRight, BookOpen, Briefcase } from "lucide-react";
import { HomeHero } from "@/components/sections/HomeHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SectionDivider } from "@/components/ui/SectionDivider";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { ImageComposition } from "@/components/ui/ImageComposition";
import { EmptyState } from "@/components/ui/EmptyState";
import { Reveal } from "@/components/ui/Reveal";
import { ServiceCard } from "@/components/cards/ServiceCard";
import { InsightCard } from "@/components/cards/InsightCard";
import { companyContent } from "@/content/company";
import { getPublishedServices } from "@/content/services";
import { getPublishedInsights } from "@/content/insights";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: companyContent.seo.defaultTitle,
  description: companyContent.seo.defaultDescription,
  path: "/",
});

export default function HomePage() {
  const publishedServices = getPublishedServices().slice(0, 3);
  const publishedInsights = getPublishedInsights().slice(0, 3);

  return (
    <>
      {/* Section 01 — Premium Hero */}
      <HomeHero />

      {/* Section 02 — Company Introduction */}
      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-6">
              <SectionHeading
                eyebrow={companyContent.homeIntro.eyebrow}
                title={companyContent.homeIntro.heading}
              />
              <div className="mt-6 space-y-5 text-base leading-relaxed text-text-slate sm:text-lg">
                {companyContent.homeIntro.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-9">
                <PrimaryButton href={companyContent.homeIntro.ctaHref}>
                  {companyContent.homeIntro.ctaLabel}
                </PrimaryButton>
              </div>
            </Reveal>

            <Reveal delay={0.12} className="lg:col-span-6">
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

      {/* Section 03 — Brand Philosophy */}
      <section className="bg-white-off py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <SectionHeading
                eyebrow={companyContent.brandPhilosophy.eyebrow}
                title={companyContent.brandPhilosophy.heading}
                description={companyContent.brandPhilosophy.intro}
              />
              <p className="text-xs tracking-wide text-text-slate">
                {companyContent.brandPhilosophy.draftNote}
              </p>
            </div>
          </Reveal>

          <div className="mt-14 divide-y divide-grey-light border-y border-grey-light">
            {companyContent.brandPhilosophy.pillars.map((pillar, index) => (
              <Reveal key={pillar.id} delay={index * 0.08}>
                <div className="grid gap-6 py-9 sm:py-11 lg:grid-cols-12 lg:items-baseline lg:gap-10">
                  <div className="flex items-baseline gap-5 lg:col-span-4">
                    <span className="font-serif text-2xl text-gold-primary">
                      {pillar.number}
                    </span>
                    <h3 className="font-serif text-2xl font-medium text-navy-primary sm:text-3xl">
                      {pillar.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-3">
                    <p className="text-sm font-medium uppercase tracking-[0.12em] text-navy-dark">
                      {pillar.summary}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-base leading-relaxed text-text-slate">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Section 04 — Our Approach Preview */}
      <section className="bg-navy-dark py-20 text-white-pure sm:py-28">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="order-2 lg:order-1 lg:col-span-6">
              <ImageComposition
                src={companyContent.approachPreview.image}
                alt={companyContent.approachPreview.imageAlt}
                aspect="landscape"
              />
            </Reveal>

            <Reveal delay={0.1} className="order-1 lg:order-2 lg:col-span-6">
              <SectionHeading
                eyebrow={companyContent.approachPreview.eyebrow}
                title={companyContent.approachPreview.heading}
                description={companyContent.approachPreview.description}
                theme="dark"
              />
              <div className="mt-9">
                <PrimaryButton
                  href={companyContent.approachPreview.ctaHref}
                  theme="dark"
                >
                  {companyContent.approachPreview.ctaLabel}
                </PrimaryButton>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Section 05 — Our Services Preview */}
      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Our Services"
                title="Structured Capabilities, Published Only Upon Verification."
                description="Official service mandates are published exclusively once formally confirmed and approved by Ceylon Wealth Capital (Pvt) Ltd."
              />
              <SecondaryButton href="/services" showArrow>
                Explore Our Services
              </SecondaryButton>
            </div>
          </Reveal>

          <div className="mt-12">
            {publishedServices.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {publishedServices.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            ) : (
              <EmptyState
                eyebrow="Services Registry"
                title="Official Service Offerings Are Currently Being Finalised"
                description="Ceylon Wealth Capital (Pvt) Ltd. publishes service mandates only after formal verification and corporate approval. For corporate enquiries in the interim, please connect with our team."
                icon={Briefcase}
                primaryCta={{ label: "Explore Services Page", href: "/services" }}
                secondaryCta={{ label: "Contact Us", href: "/contact" }}
              />
            )}
          </div>
        </Container>
      </section>

      {/* Section 06 — Company Vision & Mission Split */}
      <section className="border-y border-grey-light bg-white-off py-20 sm:py-28">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
            <Reveal className="flex flex-col justify-between border border-grey-light bg-white-pure p-8 sm:p-12">
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
                  <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-primary">
                    {companyContent.vision.eyebrow}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-medium text-navy-primary">
                  A Forward-Looking Horizon
                </h2>
                <p className="mt-5 font-serif text-lg italic leading-relaxed text-navy-dark">
                  &ldquo;{companyContent.vision.statement}&rdquo;
                </p>
                <p className="mt-4 text-xs tracking-wide text-text-slate">
                  {companyContent.vision.statementLabel}
                </p>
              </div>
              <div className="mt-8 border-t border-grey-light pt-6">
                <Link
                  href="/vision"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-navy-primary transition-colors hover:text-gold-primary"
                >
                  <span>Read Our Vision</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="flex flex-col justify-between border border-gold-primary/25 bg-navy-onyx p-8 text-white-pure sm:p-12"
            >
              <div>
                <div className="mb-4 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-gold-primary" />
                  <span className="text-xs font-medium uppercase tracking-[0.22em] text-gold-champagne">
                    {companyContent.mission.eyebrow}
                  </span>
                </div>
                <h2 className="font-serif text-3xl font-medium text-white-pure">
                  Principled Purpose
                </h2>
                <p className="mt-5 font-serif text-lg italic leading-relaxed text-gold-soft">
                  &ldquo;{companyContent.mission.statement}&rdquo;
                </p>
                <p className="mt-4 text-xs tracking-wide text-gold-champagne/75">
                  {companyContent.mission.statementLabel}
                </p>
              </div>
              <div className="mt-8 border-t border-white-pure/10 pt-6">
                <Link
                  href="/mission"
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-gold-champagne transition-colors hover:text-white-pure"
                >
                  <span>Read Our Mission</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Section 07 — Why Ceylon Wealth Capital */}
      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                eyebrow={companyContent.whyCwc.eyebrow}
                title={companyContent.whyCwc.heading}
                description={companyContent.whyCwc.intro}
              />
              <div className="mt-8">
                <SecondaryButton href="/our-values" showArrow>
                  Explore Our Values
                </SecondaryButton>
              </div>
            </Reveal>

            <div className="grid gap-8 sm:grid-cols-2 lg:col-span-7">
              {companyContent.whyCwc.points.map((point, index) => (
                <Reveal
                  key={point.title}
                  delay={index * 0.06}
                  className="border-t border-gold-primary/40 pt-6"
                >
                  <h3 className="font-serif text-xl font-medium text-navy-primary">
                    {point.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-text-slate">
                    {point.description}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <Container>
        <SectionDivider />
      </Container>

      {/* Section 08 — Insights Preview */}
      <section className="bg-white-off py-20 sm:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionHeading
                eyebrow="Insights"
                title="Perspectives & Corporate Updates"
                description="Editorial perspectives and official announcements from Ceylon Wealth Capital (Pvt) Ltd."
              />
              <SecondaryButton href="/insights" showArrow>
                Explore Insights
              </SecondaryButton>
            </div>
          </Reveal>

          <div className="mt-12">
            {publishedInsights.length > 0 ? (
              <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                {publishedInsights.map((article) => (
                  <InsightCard key={article.id} article={article} />
                ))}
              </div>
            ) : (
              <EmptyState
                eyebrow="Editorial Desk"
                title="No Published Insights Yet"
                description="Ceylon Wealth Capital (Pvt) Ltd. publishes editorial perspectives and corporate updates only after formal review and approval. Please check back as our publication schedule begins."
                icon={BookOpen}
                primaryCta={{ label: "Visit Insights", href: "/insights" }}
                secondaryCta={{ label: "About Us", href: "/about" }}
              />
            )}
          </div>
        </Container>
      </section>

      {/* Section 09 — Contact CTA */}
      <CTASection />
    </>
  );
}
