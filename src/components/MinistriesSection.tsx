import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ChevronDown, Clock, MapPin, User } from 'lucide-react';
import { CHURCH_DATA, type ContactReason } from '../data/churchData';
import { getRevealProps, motionTokens } from '../lib/motionTokens';
import { ResilientImage } from './ResilientImage';

interface MinistriesSectionProps {
  onSelectContactPrefill: (reason: ContactReason, message: string) => void;
}

export const MinistriesSection: React.FC<MinistriesSectionProps> = ({
  onSelectContactPrefill,
}) => {
  const [featuredMinistry, ...otherMinistries] = CHURCH_DATA.ministries.items;
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});
  const reduce = useReducedMotion();

  const toggleRow = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="ministerios"
      data-nav-surface="parchment"
      aria-labelledby="ministries-heading"
      className="bg-[#FAF7F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...getRevealProps(reduce)} className="max-w-2xl">
          <h2
            id="ministries-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl"
          >
            {CHURCH_DATA.ministries.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            {CHURCH_DATA.ministries.subtitle}
          </p>
        </motion.div>

        {/* Featured flagship ministry alongside real community photo */}
        {featuredMinistry && (
          <motion.div
            {...getRevealProps(reduce, 0.06)}
            className="mt-10 grid grid-cols-1 gap-8 rounded-xl border border-[#0A2540]/12 bg-white p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-10"
          >
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg ring-1 ring-inset ring-black/10">
                <ResilientImage
                  src={CHURCH_DATA.media.communityImage}
                  alt={CHURCH_DATA.media.communityImageAlt}
                  width={800}
                  height={600}
                  loading="lazy"
                  fallbackTitle={featuredMinistry.name}
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-semibold text-[#0A2540] sm:text-[1.75rem]">
                {featuredMinistry.name}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-[#57534E]">
                {featuredMinistry.summary}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-3 border-t border-[#0A2540]/10 pt-5 text-sm sm:grid-cols-3">
                <div>
                  <dt className="text-xs font-semibold text-[#7C5800]">Horario</dt>
                  <dd className="mt-0.5 font-medium text-[#1C1917]">
                    {featuredMinistry.schedule}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#7C5800]">Lugar</dt>
                  <dd className="mt-0.5 text-[#57534E]">{featuredMinistry.location}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[#7C5800]">Encargados</dt>
                  <dd className="mt-0.5 text-[#57534E]">{featuredMinistry.leader}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <a
                  href="#contacto"
                  onClick={() =>
                    onSelectContactPrefill(
                      featuredMinistry.contactReason,
                      featuredMinistry.prefillMessage,
                    )
                  }
                  className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#003B73] bg-[#003B73] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#004A8F] active:scale-[0.98] transition-[background-color,transform] duration-150"
                >
                  Consultar grupo cercano
                </a>
              </div>
            </div>
          </motion.div>
        )}

        {/* Expandable editorial directory for the remaining ministries */}
        <div className="mt-10 divide-y divide-[#0A2540]/12 border-t border-b border-[#0A2540]/12">
          {otherMinistries.map((ministry) => {
            const isExpanded = Boolean(expandedIds[ministry.id]);
            const panelId = `ministry-details-${ministry.id}`;

            return (
              <div key={ministry.id} className="py-2">
                <button
                  type="button"
                  aria-expanded={isExpanded}
                  aria-controls={panelId}
                  onClick={() => toggleRow(ministry.id)}
                  className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-left transition-colors hover:text-[#003B73]"
                >
                  <div className="grid flex-1 grid-cols-1 gap-1.5 md:grid-cols-12 md:items-baseline md:gap-6">
                    <span className="font-display text-lg font-semibold text-[#0A2540] md:col-span-4">
                      {ministry.name}
                    </span>
                    <span className="text-sm text-[#57534E] md:col-span-5">
                      {ministry.summary}
                    </span>
                    <span className="text-xs font-semibold text-[#7C5800] tabular-nums md:col-span-3 md:text-right">
                      {ministry.schedule}
                    </span>
                  </div>

                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#0A2540] transition-transform duration-200 ${
                      isExpanded ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      key={panelId}
                      id={panelId}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{
                        duration: reduce
                          ? motionTokens.duration.instant
                          : motionTokens.duration.fast,
                        ease: motionTokens.easing.smooth,
                      }}
                      className="overflow-hidden"
                    >
                      <div className="mb-5 rounded-lg border border-[#0A2540]/10 bg-white p-5 text-sm">
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div className="flex items-start gap-2.5">
                            <Clock
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#003B73]"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-xs font-semibold text-[#57534E]">Horario</p>
                              <p className="mt-0.5 font-medium text-[#1C1917] tabular-nums">
                                {ministry.schedule}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <MapPin
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#003B73]"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-xs font-semibold text-[#57534E]">Ubicación</p>
                              <p className="mt-0.5 text-[#1C1917]">{ministry.location}</p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2.5">
                            <User
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#003B73]"
                              aria-hidden="true"
                            />
                            <div>
                              <p className="text-xs font-semibold text-[#57534E]">Encargado</p>
                              <p className="mt-0.5 text-[#1C1917]">{ministry.leader}</p>
                            </div>
                          </div>
                        </div>

                        <div className="mt-5 border-t border-[#0A2540]/10 pt-4">
                          <a
                            href="#contacto"
                            onClick={() =>
                              onSelectContactPrefill(
                                ministry.contactReason,
                                ministry.prefillMessage,
                              )
                            }
                            className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#003B73] underline underline-offset-4 decoration-[#E6C619] decoration-2 hover:text-[#9E1B24]"
                          >
                            Escribir al encargado
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
