import Image from "next/image";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { PageHero } from "@/components/sections/PageHero";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";
import { SecondaryButton } from "@/components/ui/Buttons";
import { companyContent } from "@/content/company";
import { buildPageMetadata } from "@/lib/metadata";

export const metadata = buildPageMetadata({
  title: "Contact Us",
  description:
    "Connect with Ceylon Wealth Capital (Pvt) Ltd. Submit an enquiry or review official corporate contact information.",
  path: "/contact",
});

export default function ContactPage() {
  const { contactDetails } = companyContent;
  const hasVerifiedContact = Boolean(
    contactDetails.email ||
      contactDetails.phone ||
      contactDetails.address ||
      contactDetails.officeHours
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Start a Conversation."
        description="Connect with Ceylon Wealth Capital (Pvt) Ltd. for corporate enquiries and official correspondence."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      />

      <section className="bg-white-off py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left Column — Corporate Identity & Verified Contact Details */}
            <div className="space-y-8 lg:col-span-5">
              <div className="border border-grey-light bg-white-pure p-8">
                <div className="inline-block border border-gold-primary/25 bg-white-pure p-4">
                  <Image
                    src={companyContent.logoPath}
                    alt={companyContent.name}
                    width={180}
                    height={60}
                    className="h-14 w-auto object-contain"
                  />
                </div>
                <h2 className="mt-6 font-serif text-2xl font-medium text-navy-primary">
                  {companyContent.name}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-text-slate">
                  We welcome considered corporate enquiries. Please use the form to direct your message to our team.
                </p>
              </div>

              <div className="border border-grey-light bg-white-pure p-8">
                <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold-primary">
                  Corporate Information
                </p>
                <h3 className="mt-2 font-serif text-xl font-medium text-navy-primary">
                  Direct Contact Details
                </h3>

                {hasVerifiedContact ? (
                  <dl className="mt-6 space-y-5 text-sm">
                    {contactDetails.email && (
                      <div className="flex items-start gap-3.5">
                        <Mail
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-text-slate">
                            Email
                          </dt>
                          <dd className="mt-1 font-medium text-navy-primary">
                            <a
                              href={`mailto:${contactDetails.email}`}
                              className="hover:text-gold-primary"
                            >
                              {contactDetails.email}
                            </a>
                          </dd>
                        </div>
                      </div>
                    )}

                    {contactDetails.phone && (
                      <div className="flex items-start gap-3.5">
                        <Phone
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-text-slate">
                            Telephone
                          </dt>
                          <dd className="mt-1 font-medium text-navy-primary">
                            {contactDetails.phone}
                          </dd>
                        </div>
                      </div>
                    )}

                    {contactDetails.address && (
                      <div className="flex items-start gap-3.5">
                        <MapPin
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-text-slate">
                            Registered Office
                          </dt>
                          <dd className="mt-1 text-text-dark">
                            {contactDetails.address}
                          </dd>
                        </div>
                      </div>
                    )}

                    {contactDetails.officeHours && (
                      <div className="flex items-start gap-3.5">
                        <Clock
                          className="mt-0.5 h-4 w-4 shrink-0 text-gold-primary"
                          aria-hidden="true"
                        />
                        <div>
                          <dt className="text-xs uppercase tracking-wider text-text-slate">
                            Office Hours
                          </dt>
                          <dd className="mt-1 text-text-dark">
                            {contactDetails.officeHours}
                          </dd>
                        </div>
                      </div>
                    )}
                  </dl>
                ) : (
                  <p className="mt-4 text-sm leading-relaxed text-text-slate">
                    Official telephone, email, and office address details will be published here once formally confirmed by Ceylon Wealth Capital (Pvt) Ltd.
                  </p>
                )}

                {contactDetails.socialLinks.length > 0 && (
                  <div className="mt-8 border-t border-grey-light pt-6">
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-text-slate">
                      Official Channels
                    </p>
                    <div className="mt-3 flex flex-wrap gap-4">
                      {contactDetails.socialLinks.map((social) => (
                        <a
                          key={social.platform}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium text-navy-primary transition-colors hover:text-gold-primary"
                        >
                          {social.platform}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {contactDetails.address && contactDetails.mapEmbedUrl && (
                <div className="overflow-hidden border border-grey-light bg-white-pure p-2">
                  <iframe
                    title="Office Location Map"
                    src={contactDetails.mapEmbedUrl}
                    loading="lazy"
                    className="h-64 w-full border-0"
                  />
                </div>
              )}
            </div>

            {/* Right Column — Contact Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-grey-light bg-white-pure p-8 sm:flex-row sm:items-center sm:p-10">
            <div>
              <h2 className="font-serif text-2xl font-medium text-navy-primary">
                Looking for Corporate Overview Information?
              </h2>
              <p className="mt-2 text-sm text-text-slate">
                Explore our corporate philosophy, vision, mission, and values.
              </p>
            </div>
            <SecondaryButton href="/about" showArrow>
              About Us
            </SecondaryButton>
          </div>
        </Container>
      </section>
    </>
  );
}
