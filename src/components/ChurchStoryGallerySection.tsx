import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'motion/react';
import { CHURCH_DATA, type StoryPhotoItem } from '../data/churchData';
import { getRevealProps, motionTokens, springs } from '../lib/motionTokens';
import { ResilientImage } from './ResilientImage';

interface DesktopSlotConfig {
  positionClass: string;
  aspectClass: string;
  baseRotate: number;
  parallaxRange: number;
}

const DESKTOP_SLOTS: DesktopSlotConfig[] = [
  {
    positionClass: 'top-[2%] left-[1%] xl:left-[2%] w-[160px] xl:w-[195px]',
    aspectClass: 'aspect-[4/3]',
    baseRotate: -7,
    parallaxRange: 20,
  },
  {
    positionClass: 'top-[1%] left-[24%] xl:left-[24%] w-[150px] xl:w-[180px]',
    aspectClass: 'aspect-[3/2]',
    baseRotate: 4,
    parallaxRange: 14,
  },
  {
    positionClass: 'top-[2%] right-[24%] xl:right-[24%] w-[150px] xl:w-[180px]',
    aspectClass: 'aspect-[5/4]',
    baseRotate: -5,
    parallaxRange: 16,
  },
  {
    positionClass: 'top-[1%] right-[1%] xl:right-[2%] w-[160px] xl:w-[195px]',
    aspectClass: 'aspect-[4/3]',
    baseRotate: 6,
    parallaxRange: 22,
  },
  {
    positionClass: 'top-[30%] -left-[1%] xl:left-[0%] w-[160px] xl:w-[190px]',
    aspectClass: 'aspect-[5/4]',
    baseRotate: 5,
    parallaxRange: -16,
  },
  {
    positionClass: 'top-[29%] -right-[1%] xl:right-[0%] w-[160px] xl:w-[190px]',
    aspectClass: 'aspect-[4/3]',
    baseRotate: -6,
    parallaxRange: -18,
  },
  {
    positionClass: 'bottom-[26%] left-[1%] xl:left-[3%] w-[155px] xl:w-[185px]',
    aspectClass: 'aspect-[4/3]',
    baseRotate: -5,
    parallaxRange: 18,
  },
  {
    positionClass: 'bottom-[27%] right-[1%] xl:right-[3%] w-[155px] xl:w-[185px]',
    aspectClass: 'aspect-[3/2]',
    baseRotate: 6,
    parallaxRange: 20,
  },
  {
    positionClass: 'bottom-[2%] left-[2%] xl:left-[4%] w-[165px] xl:w-[200px]',
    aspectClass: 'aspect-[3/2]',
    baseRotate: 4,
    parallaxRange: 24,
  },
  {
    positionClass: 'bottom-[1%] left-[25%] xl:left-[25%] w-[150px] xl:w-[180px]',
    aspectClass: 'aspect-[4/3]',
    baseRotate: -6,
    parallaxRange: 14,
  },
  {
    positionClass: 'bottom-[2%] right-[25%] xl:right-[25%] w-[150px] xl:w-[180px]',
    aspectClass: 'aspect-[5/4]',
    baseRotate: 5,
    parallaxRange: 16,
  },
  {
    positionClass: 'bottom-[1%] right-[2%] xl:right-[4%] w-[165px] xl:w-[200px]',
    aspectClass: 'aspect-[4/3]',
    baseRotate: -5,
    parallaxRange: 22,
  },
];

const MOBILE_ROTATIONS = [-4, 3, -3, 4, -5, 3, -3, 5, -4, 3, -5, 4];

interface DevelopedFilmPrintProps {
  photo: StoryPhotoItem;
  index: number;
  aspectClass: string;
  baseRotate: number;
  parallaxRange: number;
  scrollYProgress: MotionValue<number>;
  stageRef: React.RefObject<HTMLDivElement | null>;
  getNextZ: () => number;
  onSelect: (index: number) => void;
  reduce: boolean | null;
  wrapperClassName?: string;
}

const DevelopedFilmPrint: React.FC<DevelopedFilmPrintProps> = ({
  photo,
  index,
  aspectClass,
  baseRotate,
  parallaxRange,
  scrollYProgress,
  stageRef,
  getNextZ,
  onSelect,
  reduce,
  wrapperClassName = '',
}) => {
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const pointerDownPosRef = useRef<{ x: number; y: number } | null>(null);
  const didDragRef = useRef(false);

  const parallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    [parallaxRange, -parallaxRange],
  );
  const entranceDelay = reduce ? 0 : Math.min(index * 0.05, 0.55);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerDownPosRef.current = { x: e.clientX, y: e.clientY };
    didDragRef.current = false;
    if (wrapperRef.current) {
      wrapperRef.current.style.zIndex = String(getNextZ());
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const startPos = pointerDownPosRef.current;
    const dx = startPos ? Math.abs(e.clientX - startPos.x) : 0;
    const dy = startPos ? Math.abs(e.clientY - startPos.y) : 0;
    if (didDragRef.current || dx > 6 || dy > 6) {
      return;
    }
    onSelect(index);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect(index);
    }
  };

  return (
    <motion.div
      ref={wrapperRef}
      initial={{ opacity: 0, scale: reduce ? 1 : 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: reduce ? motionTokens.duration.instant : 0.45,
        delay: entranceDelay,
        ease: motionTokens.easing.smooth,
      }}
      style={reduce || parallaxRange === 0 ? undefined : { y: parallaxY }}
      className={`z-10 ${wrapperClassName}`}
    >
      <motion.div
        role="button"
        tabIndex={0}
        aria-label={`Ampliar foto ${index + 1}: ${photo.alt}`}
        drag={!reduce}
        dragConstraints={stageRef}
        dragElastic={0.18}
        dragMomentum={true}
        dragTransition={{
          power: 0.2,
          timeConstant: 160,
          bounceStiffness: 260,
          bounceDamping: 22,
        }}
        onPointerDown={handlePointerDown}
        onDragStart={() => {
          didDragRef.current = true;
        }}
        onDragEnd={() => {
          window.requestAnimationFrame(() => {
            didDragRef.current = false;
          });
        }}
        onClick={handleClick}
        onKeyDown={handleKeyDown}
        initial={{ rotate: baseRotate }}
        whileHover={
          reduce ? undefined : { scale: 1.05, rotate: baseRotate * 0.4 }
        }
        whileDrag={
          reduce
            ? undefined
            : {
                scale: 1.08,
                rotate: 0,
                boxShadow: '0 24px 50px rgba(10,37,64,0.22)',
              }
        }
        transition={springs.snappy}
        className={`rounded-[4px] border border-[#0A2540]/12 bg-white p-1.5 shadow-[0_14px_32px_rgba(10,37,64,0.12)] select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#003B73] ${
          reduce ? 'cursor-pointer' : 'cursor-grab active:cursor-grabbing'
        }`}
      >
        <div
          className={`relative ${aspectClass} overflow-hidden rounded-[2px] bg-[#0A2540]/5`}
        >
          <div className="pointer-events-none h-full w-full">
            <ResilientImage
              src={photo.src}
              alt={photo.alt}
              width={640}
              height={480}
              loading="lazy"
              className={`h-full w-full object-cover ${photo.objectPosition ?? 'object-center'}`}
            />
          </div>
          {!reduce && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0.72 }}
              whileInView={{ opacity: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.85,
                delay: entranceDelay + 0.08,
                ease: motionTokens.easing.smooth,
              }}
              className="pointer-events-none absolute inset-0 bg-[#FAF7F2]"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export const ChurchStoryGallerySection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const topZRef = useRef(25);
  const lastTriggerRef = useRef<HTMLElement | null>(null);
  const dialogRef = useRef<HTMLDivElement | null>(null);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const { title, description, photos } = CHURCH_DATA.storyGallery;
  const topMobilePhotos = photos.slice(0, 6);
  const bottomMobilePhotos = photos.slice(6, 12);

  const getNextZ = useCallback(() => {
    topZRef.current += 1;
    return topZRef.current;
  }, []);

  const openPhoto = useCallback((index: number) => {
    lastTriggerRef.current = document.activeElement as HTMLElement | null;
    setSelectedIndex(index);
  }, []);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    window.requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length,
    );
  }, [photos.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length,
    );
  }, [photos.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const activePhoto = selectedIndex !== null ? photos[selectedIndex] : null;

  return (
    <section
      ref={sectionRef}
      id="nuestra-historia"
      data-nav-surface="white"
      aria-labelledby="story-gallery-heading"
      className="relative overflow-x-clip bg-white py-20 sm:py-28 lg:py-24"
    >
      <div
        ref={stageRef}
        className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:flex lg:min-h-[760px] lg:items-center lg:justify-center lg:px-8 xl:min-h-[820px]"
      >
        {/* Mobile & tablet top photo cluster */}
        <div className="mb-10 grid grid-cols-3 gap-2.5 sm:gap-4 lg:hidden">
          {topMobilePhotos.map((photo, index) => (
            <DevelopedFilmPrint
              key={`mobile-${photo.id}`}
              photo={photo}
              index={index}
              aspectClass="aspect-[4/3]"
              baseRotate={MOBILE_ROTATIONS[index] ?? 0}
              parallaxRange={0}
              scrollYProgress={scrollYProgress}
              stageRef={stageRef}
              getNextZ={getNextZ}
              onSelect={openPhoto}
              reduce={reduce}
              wrapperClassName="relative"
            />
          ))}
        </div>

        {/* Centered narrative centerpiece */}
        <div className="pointer-events-none relative z-20 mx-auto max-w-[440px] text-center xl:max-w-[500px]">
          <motion.div {...getRevealProps(reduce)} className="pointer-events-auto">
            <h2
              id="story-gallery-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl xl:text-[2.75rem] xl:leading-[1.14]"
            >
              {title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-[#57534E] xl:text-lg">
              {description}
            </p>
          </motion.div>
        </div>

        {/* Mobile & tablet bottom photo cluster */}
        <div className="mt-10 grid grid-cols-3 gap-2.5 sm:gap-4 lg:hidden">
          {bottomMobilePhotos.map((photo, offsetIndex) => {
            const index = offsetIndex + 6;
            return (
              <DevelopedFilmPrint
                key={`mobile-${photo.id}`}
                photo={photo}
                index={index}
                aspectClass="aspect-[4/3]"
                baseRotate={MOBILE_ROTATIONS[index] ?? 0}
                parallaxRange={0}
                scrollYProgress={scrollYProgress}
                stageRef={stageRef}
                getNextZ={getNextZ}
                onSelect={openPhoto}
                reduce={reduce}
                wrapperClassName="relative"
              />
            );
          })}
        </div>

        {/* Desktop perimeter developed film prints */}
        {photos.slice(0, DESKTOP_SLOTS.length).map((photo, index) => {
          const slot = DESKTOP_SLOTS[index];
          return (
            <DevelopedFilmPrint
              key={`desktop-${photo.id}`}
              photo={photo}
              index={index}
              aspectClass={slot.aspectClass}
              baseRotate={slot.baseRotate}
              parallaxRange={slot.parallaxRange}
              scrollYProgress={scrollYProgress}
              stageRef={stageRef}
              getNextZ={getNextZ}
              onSelect={openPhoto}
              reduce={reduce}
              wrapperClassName={`hidden lg:block absolute ${slot.positionClass}`}
            />
          );
        })}
      </div>

      {/* Expanded image-only Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Imagen ampliada de IEPJ"
            tabIndex={-1}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: reduce
                ? motionTokens.duration.instant
                : motionTokens.duration.fast,
            }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-[#0A2540]/92 p-4 outline-none backdrop-blur-[6px] sm:p-8"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activePhoto.id}
                src={activePhoto.src}
                alt={activePhoto.alt}
                onClick={(e) => e.stopPropagation()}
                initial={reduce ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={springs.snappy}
                className="block h-auto max-h-[88vh] w-auto max-w-[92vw] cursor-default rounded-lg object-contain shadow-2xl"
              />
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
