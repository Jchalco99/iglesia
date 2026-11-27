import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { CHURCH_DATA } from '../data/churchData';
import { track } from '../lib/analytics';
import { motionTokens } from '../lib/motionTokens';
import { ResilientImage } from './ResilientImage';

export const HeroSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      data-nav-surface="hero"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen min-h-[100dvh] items-center justify-center overflow-hidden bg-[#0A2540] text-white"
    >
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          style={reduce ? undefined : { y: imageY }}
          className="h-full w-full scale-[1.08]"
        >
          <ResilientImage
            src={CHURCH_DATA.media.heroImage}
            alt={CHURCH_DATA.media.heroImageAlt}
            width={1600}
            height={900}
            loading="eager"
            fetchPriority="high"
            fallbackTitle={CHURCH_DATA.identity.name}
            className="h-full w-full object-cover object-center"
          />
        </motion.div>
        {/* Dedicated top scrim so white navbar links hold >= 7:1 over the bright ceiling skylight */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#081C33]/85 via-[#081C33]/48 to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#081C33]/48"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#081C33]/78 via-transparent to-transparent"
        />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 pt-28 pb-16 text-center sm:px-6 sm:pt-32 sm:pb-20 lg:px-8">
        <motion.h1
          id="hero-heading"
          initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.md }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? motionTokens.duration.instant : motionTokens.duration.slow,
            ease: motionTokens.easing.smooth,
          }}
          className="font-display text-[clamp(2.35rem,5.4vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-white"
        >
          {CHURCH_DATA.hero.title}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? motionTokens.duration.instant : motionTokens.duration.normal,
            delay: reduce ? 0 : 0.09,
            ease: motionTokens.easing.smooth,
          }}
          className="mx-auto mt-5 max-w-2xl text-sm font-medium tracking-wide text-white/92 tabular-nums sm:text-base"
        >
          {CHURCH_DATA.hero.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: reduce ? motionTokens.duration.instant : motionTokens.duration.normal,
            delay: reduce ? 0 : 0.18,
            ease: motionTokens.easing.smooth,
          }}
          className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6"
        >
          <a
            id="hero-primary-cta"
            href="#planifica-visita"
            onClick={() => track('cta_visita_click', { source: 'hero_primary' })}
            className="inline-flex min-h-[48px] w-full items-center justify-center whitespace-nowrap rounded-md bg-[#E6C619] px-7 py-3.5 text-base font-bold text-[#0A2540] hover:bg-[#D4B410] active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-[#F4D35E] sm:w-auto"
          >
            {CHURCH_DATA.hero.primaryCta}
          </a>

          <a
            href="#ubicacion"
            className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap text-sm font-semibold text-white/95 underline underline-offset-4 decoration-white/55 hover:text-[#F4D35E] hover:decoration-[#F4D35E] transition-colors focus-visible:outline-[#F4D35E]"
          >
            {CHURCH_DATA.hero.secondaryCta}
          </a>
        </motion.div>
      </div>
    </section>
  );
};
