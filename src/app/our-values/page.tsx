import { PageHero } from "@/components/sections/PageHero";
import { CTASection } from "@/components/sections/CTASection";
import { Container } from "@/components/ui/Container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { Reveal } from "@/components/ui/Reveal";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Our Values",
  description:
    "Explore the conceptual corporate values of integrity, transparency, responsibility, professionalism, and long-term perspective.",
  path: "/our-values",
});

export default function OurValuesPage() {
  const { values } = companyContent;

  return (
    <>
      <PageHero
        eyebrow={values.eyebrow}
        title={values.heading}
        description={values.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us", href: "/about" },
          { label: "Our Values" },
        ]}
        note={values.draftNote}
      />

      <section className="bg-white-pure py-20 sm:py-28">
        <Container>
          <div className="divide-y divide-grey-light border-y border-grey-light">
            {values.items.map((value, index) => (
              <Reveal key={value.id} delay={index * 0.06}>
                <div className="grid gap-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-baseline lg:gap-10">
                  <div className="flex items-baseline gap-5 lg:col-span-4">
                    <span className="font-serif text-2xl text-gold-primary">
                      {value.number}
                    </span>
                    <h2 className="font-serif text-2xl font-medium text-navy-primary sm:text-3xl">
                      {value.title}
                    </h2>
                  </div>

                  <div className="lg:col-span-3">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-gold-primary">
                      {value.subtitle}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <p className="text-base leading-relaxed text-text-slate">
                      {value.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border border-grey-light bg-white-off p-8 sm:p-10">
            <div>
              <h3 className="font-serif text-2xl font-medium text-navy-primary">
                Continue Exploring Our Corporate Identity
              </h3>
              <p className="mt-2 text-sm text-text-slate">
                Learn more about how these principles inform our broader corporate approach.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <PrimaryButton href="/our-approach">Our Approach</PrimaryButton>
              <SecondaryButton href="/contact">Contact Us</SecondaryButton>
            </div>
          </div>
        </Container>
      </section>

      <CTASection />
    </>
  );
}
