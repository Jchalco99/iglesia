import React, { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { CHURCH_DATA } from '../data/churchData';
import { motionTokens } from '../lib/motionTokens';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({
  isOpen,
  onClose,
}) => {
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.requestAnimationFrame(() => {
      closeBtnRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusables = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: motionTokens.duration.fast, ease: motionTokens.easing.sharp }}
            className="fixed inset-0 bg-[#0A2540]/65"
            aria-hidden="true"
            onClick={onClose}
          />

          <motion.div
            ref={dialogRef}
            initial={{
              opacity: 0,
              y: reduce ? 0 : motionTokens.distance.sm,
              scale: reduce ? 1 : 0.97,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: reduce ? 0 : motionTokens.distance.sm,
              scale: reduce ? 1 : 0.97,
            }}
            transition={{
              duration: reduce ? motionTokens.duration.instant : motionTokens.duration.fast,
              ease: motionTokens.easing.smooth,
            }}
            className="relative z-10 flex max-h-[85vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#0A2540]/18 bg-[#FAF7F2] shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0A2540]/12 bg-white px-6 py-5">
              <div>
                <p className="text-xs font-bold tracking-wide text-[#7C5800] uppercase">
                  {CHURCH_DATA.privacyPolicy.lawReference}
                </p>
                <h2
                  id="privacy-modal-title"
                  className="mt-1 font-display text-xl font-semibold text-[#0A2540] sm:text-2xl"
                >
                  {CHURCH_DATA.privacyPolicy.title}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Cerrar política de privacidad"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-[#0A2540] hover:bg-[#F2ECE1] transition-colors"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
              {CHURCH_DATA.privacyPolicy.sections.map((section) => (
                <section key={section.heading}>
                  <h3 className="font-display text-base font-semibold text-[#0A2540]">
                    {section.heading}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57534E]">
                    {section.body}
                  </p>
                </section>
              ))}
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-[#0A2540]/12 bg-white px-6 py-4">
              <p className="text-xs text-[#57534E]">
                {CHURCH_DATA.privacyPolicy.lastUpdated}
              </p>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] rounded-md bg-[#003B73] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#004A8F] active:scale-[0.98] transition-[background-color,transform] duration-150"
              >
                Entendido
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
