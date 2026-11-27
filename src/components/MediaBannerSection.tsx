import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ExternalLink, Play } from 'lucide-react';
import { CHURCH_DATA } from '../data/churchData';
import { track } from '../lib/analytics';
import { getLimaServiceStatus, type LimaServiceStatus } from '../lib/churchUtils';
import { getRevealProps } from '../lib/motionTokens';
import { ResilientImage } from './ResilientImage';

export const MediaBannerSection: React.FC = () => {
  const [serviceStatus, setServiceStatus] = useState<LimaServiceStatus>(() =>
    getLimaServiceStatus(new Date()),
  );
  const reduce = useReducedMotion();

  useEffect(() => {
    const interval = window.setInterval(() => {
      setServiceStatus(getLimaServiceStatus(new Date()));
    }, 60_000);
    return () => window.clearInterval(interval);
  }, []);

  const sermon = CHURCH_DATA.mediaBanner.latestSermon;
  const cleanBadgeText = serviceStatus.badgeText.replace(/^●\s*/, '');

  return (
    <section
      id="predicas"
      data-nav-surface="navy"
      aria-labelledby="media-heading"
      className="bg-[#0A2540] py-16 text-white sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <motion.div {...getRevealProps(reduce)} className="lg:col-span-6">
            <div data-testid="live-status-indicator" className="flex items-center gap-2.5">
              {serviceStatus.isLive && (
                <span
                  className="inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-[#F87171]"
                  aria-hidden="true"
                />
              )}
              <span
                className={`text-xs font-bold tracking-wide uppercase ${
                  serviceStatus.isLive ? 'text-[#FECACA]' : 'text-[#F4D35E]'
                }`}
              >
                {cleanBadgeText}
              </span>
            </div>
            <p className="mt-1 text-xs text-white/80">{serviceStatus.subText}</p>

            <h2
              id="media-heading"
              className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl"
            >
              {CHURCH_DATA.mediaBanner.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/88">
              {CHURCH_DATA.mediaBanner.subtitle}
            </p>

            <div className="mt-8 border-t border-white/18 pt-6">
              <p className="text-xs font-bold tracking-wide text-[#F4D35E] tabular-nums">
                {sermon.series} · {sermon.dateLabel} · {sermon.duration}
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-white">
                {sermon.title}
              </h3>
              <p className="mt-1.5 text-sm text-white/85">
                {sermon.scripture} · {sermon.preacher}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-5">
                <a
                  href={sermon.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    track('sermon_click', {
                      sermon_title: sermon.title,
                      is_live: serviceStatus.isLive,
                    })
                  }
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#E6C619] px-5 py-3 text-sm font-bold text-[#0A2540] hover:bg-[#D4B410] active:scale-[0.98] transition-[background-color,transform] duration-150 focus-visible:outline-[#F4D35E]"
                >
                  <Play className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {serviceStatus.isLive
                      ? 'Ver transmisión en YouTube'
                      : 'Ver prédica en YouTube'}
                  </span>
                </a>

                <a
                  href={CHURCH_DATA.mediaBanner.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => track('sermon_click', { sermon_title: 'youtube_channel' })}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#F4D35E] underline underline-offset-4 hover:text-white transition-colors focus-visible:outline-[#F4D35E]"
                >
                  <span>Ver todas las prédicas en YouTube</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.div {...getRevealProps(reduce, 0.08)} className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl ring-1 ring-inset ring-white/15">
              <ResilientImage
                src={CHURCH_DATA.media.sermonImage}
                alt={CHURCH_DATA.media.sermonImageAlt}
                width={1280}
                height={720}
                loading="lazy"
                fallbackTitle={sermon.title}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
