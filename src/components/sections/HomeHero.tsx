"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { PrimaryButton, SecondaryButton } from "@/components/ui/Buttons";
import { companyContent } from "@/content/company";

export function HomeHero() {
  const prefersReducedMotion = useReducedMotion();
  const { hero } = companyContent;

  const fadeUp = (delay: number) =>
    prefersReducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] as const },
        };

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden bg-navy-onyx pb-20 pt-36 text-white-pure sm:pt-44 lg:min-h-[92vh] lg:pb-28">
      {/* Architectural Background */}
      <div className="absolute inset-0">
        <Image
          src={hero.image}
          alt={hero.imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-navy-onyx via-navy-onyx/85 to-navy-onyx/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-navy-onyx via-transparent to-navy-onyx/40"
        />
      </div>

      {/* Subtle Architectural Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-[12%] hidden w-px bg-gradient-to-b from-transparent via-gold-primary/25 to-transparent lg:block"
      />

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <motion.div {...fadeUp(0.05)} className="mb-6 flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-10 bg-gold-primary" />
            <span className="text-xs font-medium uppercase tracking-[0.24em] text-gold-champagne">
              {hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            {...fadeUp(0.15)}
            className="font-serif text-4xl font-medium leading-[1.12] tracking-[-0.015em] text-white-pure sm:text-5xl lg:text-[3.75rem]"
          >
            {hero.headline}
          </motion.h1>

          <motion.p
            {...fadeUp(0.25)}
            className="mt-7 max-w-xl text-base leading-relaxed text-gold-soft/90 sm:text-lg"
          >
            {hero.supportingText}
          </motion.p>

          <motion.div
            {...fadeUp(0.35)}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <PrimaryButton href={hero.primaryCta.href} theme="dark">
              {hero.primaryCta.label}
            </PrimaryButton>
            <SecondaryButton href={hero.secondaryCta.href} theme="dark">
              {hero.secondaryCta.label}
            </SecondaryButton>
          </motion.div>
        </div>
      </Container>

      {/* Bottom Gold Hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-gold-primary/50 via-gold-champagne/30 to-transparent"
      />
    </section>
  );
}
