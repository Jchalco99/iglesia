import React, { useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { BookOpen } from 'lucide-react';
import {
  CHURCH_DATA,
  type ContactReason,
  type DiscipleshipLevel,
} from '../data/churchData';
import { getRevealProps, motionTokens, springs } from '../lib/motionTokens';

interface DiscipleshipMaterialsSectionProps {
  onSelectContactPrefill: (reason: ContactReason, message: string) => void;
}

export const DiscipleshipMaterialsSection: React.FC<
  DiscipleshipMaterialsSectionProps
> = ({ onSelectContactPrefill }) => {
  const levels = CHURCH_DATA.discipleship.levels;
  const [selectedLevel, setSelectedLevel] = useState<DiscipleshipLevel>('Todos');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const reduce = useReducedMotion();

  const filteredMaterials =
    selectedLevel === 'Todos'
      ? CHURCH_DATA.discipleship.materials
      : CHURCH_DATA.discipleship.materials.filter((m) => m.level === selectedLevel);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIdx = (idx + 1) % levels.length;
    } else if (event.key === 'ArrowLeft') {
      nextIdx = (idx - 1 + levels.length) % levels.length;
    } else if (event.key === 'Home') {
      nextIdx = 0;
    } else if (event.key === 'End') {
      nextIdx = levels.length - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      const nextLevel = levels[nextIdx];
      setSelectedLevel(nextLevel);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="discipulado"
      data-nav-surface="parchment"
      aria-labelledby="discipleship-heading"
      className="bg-[#FAF7F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...getRevealProps(reduce)} className="max-w-2xl">
          <h2
            id="discipleship-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl"
          >
            {CHURCH_DATA.discipleship.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            {CHURCH_DATA.discipleship.subtitle}
          </p>
        </motion.div>

        <div
          role="tablist"
          aria-label="Filtrar materiales de discipulado por nivel"
          className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-b border-[#0A2540]/14"
        >
          {levels.map((level, idx) => {
            const isSelected = selectedLevel === level;
            return (
              <button
                key={level}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                type="button"
                role="tab"
                id={`tab-disc-${idx}`}
                aria-selected={isSelected}
                aria-controls="discipleship-panel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedLevel(level)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className={`relative min-h-[44px] pb-3 pt-2 text-sm transition-colors ${
                  isSelected
                    ? 'font-bold text-[#0A2540]'
                    : 'font-semibold text-[#57534E] hover:text-[#0A2540]'
                }`}
              >
                <span>{level}</span>
                {isSelected && (
                  <motion.span
                    layoutId="discipleship-tab-indicator"
                    transition={reduce ? { duration: 0.12 } : springs.snappy}
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-px h-0.5 bg-[#003B73]"
                  />
                )}
              </button>
            );
          })}
        </div>

        <div
          id="discipleship-panel"
          role="tabpanel"
          aria-labelledby={`tab-disc-${levels.indexOf(selectedLevel)}`}
          className="mt-8"
        >
          <AnimatePresence mode="wait" initial={false}>
            {filteredMaterials.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm }}
                transition={{
                  duration: reduce ? motionTokens.duration.instant : motionTokens.duration.fast,
                  ease: motionTokens.easing.smooth,
                }}
                className="rounded-lg border border-[#0A2540]/12 bg-white p-8 text-center"
              >
                <p className="text-sm text-[#57534E]">
                  No hay materiales disponibles en esta categoría por ahora.
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedLevel('Todos')}
                  className="mt-4 inline-flex min-h-[44px] items-center rounded-md border border-[#003B73] px-4 py-2 text-sm font-semibold text-[#003B73] hover:bg-[#003B73] hover:text-white transition-colors"
                >
                  Ver todos los niveles
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={selectedLevel}
                initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm }}
                transition={{
                  duration: reduce ? motionTokens.duration.instant : motionTokens.duration.fast,
                  ease: motionTokens.easing.smooth,
                }}
                className="grid grid-cols-1 gap-x-12 md:grid-cols-2"
              >
                {filteredMaterials.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col justify-between border-b border-[#0A2540]/12 py-7"
                  >
                    <div>
                      <p className="text-xs font-bold tracking-wide text-[#7C5800] tabular-nums">
                        {item.level} · {item.sessions}
                      </p>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#0A2540]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E]">
                        <BookOpen className="h-3.5 w-3.5 text-[#003B73]" aria-hidden="true" />
                        <span>{item.format}</span>
                      </span>

                      <a
                        href="#contacto"
                        onClick={() =>
                          onSelectContactPrefill(
                            'Información de discipulado',
                            `Hola, quisiera solicitar la guía de discipulado "${item.title}" (${item.level}).`,
                          )
                        }
                        className="inline-flex min-h-[44px] items-center text-sm font-bold text-[#003B73] underline underline-offset-4 decoration-[#E6C619] decoration-2 hover:text-[#9E1B24]"
                      >
                        Solicitar esta guía
                      </a>
                    </div>
                  </article>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
