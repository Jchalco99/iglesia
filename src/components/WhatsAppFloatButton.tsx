import React, { useCallback, useEffect } from 'react';
import { motion, useAnimationControls, useReducedMotion } from 'motion/react';
import { CHURCH_DATA } from '../data/churchData';
import { track } from '../lib/analytics';
import { buildWhatsAppUrl } from '../lib/churchUtils';
import { springs } from '../lib/motionTokens';

export const WhatsAppFloatButton: React.FC = () => {
  const href = buildWhatsAppUrl(
    CHURCH_DATA.identity.whatsappNumber,
    CHURCH_DATA.identity.whatsappDefaultMessage,
  );
  const controls = useAnimationControls();
  const reduce = useReducedMotion();

  const triggerSquashJump = useCallback(() => {
    if (reduce) return;
    void controls.start({
      scaleX: [1, 1.2, 0.86, 1.07, 1],
      scaleY: [1, 0.82, 1.2, 0.94, 1],
      y: [0, 2, -6, 0],
      rotate: [0, -8, 10, -4, 0],
      transition: { duration: 0.56, ease: 'easeInOut' },
    });
  }, [controls, reduce]);

  useEffect(() => {
    if (reduce) return;
    const timer = window.setTimeout(() => {
      triggerSquashJump();
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [reduce, triggerSquashJump]);

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Escribir por WhatsApp a ${CHURCH_DATA.identity.name}`}
      onClick={() => track('whatsapp_click', { source: 'floating_button' })}
      onMouseEnter={triggerSquashJump}
      onFocus={triggerSquashJump}
      whileHover={reduce ? undefined : { y: -3, scale: 1.04 }}
      whileTap={reduce ? undefined : { scale: 0.93 }}
      transition={springs.snappy}
      className="fixed right-4 bottom-4 z-30 inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-[#0A2540] text-[#FAF7F2] shadow-[0_12px_28px_-6px_rgba(10,37,64,0.45)] hover:bg-[#103256] transition-colors duration-150 focus-visible:outline-[#F4D35E] sm:right-6 sm:bottom-6 sm:w-auto sm:gap-2.5 sm:px-5"
    >
      <motion.svg
        animate={controls}
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-6 w-6 shrink-0 text-[#E6C619]"
        style={{ transformOrigin: 'center bottom' }}
      >
        <path d="M12.031 2c-5.516 0-9.969 4.453-9.969 9.969 0 1.766.469 3.484 1.344 5l-1.406 5.156 5.281-1.391c1.469.797 3.109 1.219 4.75 1.219 5.516 0 9.969-4.453 9.969-9.969S17.547 2 12.031 2zm5.813 14.125c-.25.703-1.438 1.344-2 1.422-.516.078-1.172.109-1.891-.125-.438-.141-1-.328-1.719-.641-3.031-1.313-5-4.359-5.156-4.563-.156-.203-1.234-1.641-1.234-3.125 0-1.484.781-2.219 1.063-2.516.281-.297.609-.375.813-.375.203 0 .406.016.578.016.188 0 .438-.078.688.516.25.609.859 2.094.938 2.25.078.156.125.344.031.547-.094.203-.156.328-.313.5-.156.172-.328.391-.469.531-.156.156-.313.328-.141.641.188.313.813 1.344 1.75 2.172 1.203 1.078 2.219 1.406 2.531 1.563.313.156.484.125.672-.078.188-.203.781-.906.984-1.219.203-.313.422-.266.703-.156.281.109 1.797.844 2.109 1 .313.156.516.234.594.359.078.125.078.734-.172 1.438z" />
      </motion.svg>
      <span className="hidden text-sm font-semibold tracking-wide sm:inline">
        Escríbenos
      </span>
    </motion.a>
  );
};
