import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CHURCH_DATA } from '../data/churchData';
import { getRevealProps, motionTokens } from '../lib/motionTokens';

export const FourfoldGospelSection: React.FC = () => {
  const reduce = useReducedMotion();

  return (
    <section
      id="nuestra-fe"
      data-nav-surface="parchment"
      aria-labelledby="fourfold-heading"
      className="border-t border-[#0A2540]/10 bg-[#FAF7F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            {...getRevealProps(reduce)}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <div className="h-[2px] w-12 bg-[#C9A227]" aria-hidden="true" />
            <h2
              id="fourfold-heading"
              className="mt-5 font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl"
            >
              {CHURCH_DATA.fourfoldGospel.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#57534E]">
              {CHURCH_DATA.fourfoldGospel.subtitle}
            </p>
            <p className="mt-5 text-xs font-semibold text-[#7C5800]">
              {CHURCH_DATA.fourfoldGospel.referenceNote}
            </p>
          </motion.div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#0A2540]/12 border-t border-b border-[#0A2540]/12">
              {CHURCH_DATA.fourfoldGospel.pillars.map((pillar, idx) => (
                <motion.article
                  key={pillar.title}
                  {...getRevealProps(reduce, idx * 0.05, motionTokens.distance.sm)}
                  className="py-8 sm:py-10"
                >
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-8">
                    <div className="md:col-span-4">
                      <h3 className="font-display text-2xl font-semibold text-[#0A2540]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs font-bold tracking-wide text-[#7C5800]">
                        {pillar.verseRef}
                      </p>
                    </div>

                    <div className="md:col-span-8">
                      <blockquote className="font-display text-lg italic leading-relaxed text-[#1C1917]">
                        “{pillar.verseText}”
                      </blockquote>
                      <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
                        {pillar.reflection}
                      </p>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
