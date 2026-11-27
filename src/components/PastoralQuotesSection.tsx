import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CHURCH_DATA } from '../data/churchData';
import { getRevealProps, motionTokens } from '../lib/motionTokens';

export const PastoralQuotesSection: React.FC = () => {
  const [featuredQuote, ...secondaryQuotes] = CHURCH_DATA.pastoralQuotes.items;
  const reduce = useReducedMotion();

  return (
    <section
      data-nav-surface="linen"
      aria-labelledby="pastoral-quotes-heading"
      className="bg-[#F2ECE1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...getRevealProps(reduce)} className="max-w-2xl">
          <h2
            id="pastoral-quotes-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl"
          >
            {CHURCH_DATA.pastoralQuotes.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            {CHURCH_DATA.pastoralQuotes.subtitle}
          </p>
        </motion.div>

        {featuredQuote && (
          <motion.figure
            {...getRevealProps(reduce, 0.06, motionTokens.distance.md)}
            className="mt-12 border-t border-[#0A2540]/14 pt-10"
          >
            <div className="h-[2px] w-12 bg-[#C9A227]" aria-hidden="true" />
            <blockquote className="mt-5 max-w-4xl font-display text-2xl italic leading-relaxed text-[#0A2540] sm:text-[1.85rem] sm:leading-[1.4]">
              “{featuredQuote.quote}”
            </blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="font-bold text-[#0A2540]">{featuredQuote.author}</span>
              <span className="mx-2 text-[#57534E]" aria-hidden="true">·</span>
              <span className="text-[#57534E]">{featuredQuote.role}</span>
            </figcaption>
          </motion.figure>
        )}

        <div className="mt-12 grid grid-cols-1 gap-8 border-t border-[#0A2540]/12 pt-10 md:grid-cols-2 md:gap-12">
          {secondaryQuotes.map((item, idx) => (
            <motion.figure
              key={item.id}
              {...getRevealProps(reduce, 0.1 + idx * 0.06, motionTokens.distance.sm)}
            >
              <blockquote className="font-display text-lg italic leading-relaxed text-[#1C1917]">
                “{item.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-bold text-[#0A2540]">{item.author}</span>
                <span className="mx-2 text-[#57534E]" aria-hidden="true">·</span>
                <span className="text-[#57534E]">{item.role}</span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
};
