import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { AlertCircle, Check, Copy } from 'lucide-react';
import { CHURCH_DATA } from '../data/churchData';
import { getRevealProps } from '../lib/motionTokens';

export const GenerositySection: React.FC = () => {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copyErrorId, setCopyErrorId] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const handleCopy = async (id: string, textToCopy: string) => {
    setCopyErrorId(null);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(textToCopy);
      } else {
        const tempInput = document.createElement('textarea');
        tempInput.value = textToCopy;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(tempInput);
        if (!ok) {
          throw new Error('execCommand copy failed');
        }
      }
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((current) => (current === id ? null : current));
      }, 2400);
    } catch {
      setCopiedId(null);
      setCopyErrorId(id);
    }
  };

  return (
    <section
      id="generosidad"
      data-nav-surface="linen"
      aria-labelledby="generosity-heading"
      className="bg-[#F2ECE1] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <motion.div {...getRevealProps(reduce)} className="lg:col-span-5">
            <h2
              id="generosity-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl"
            >
              {CHURCH_DATA.generosity.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#57534E]">
              {CHURCH_DATA.generosity.subtitle}
            </p>
            <p className="mt-6 border-t border-[#0A2540]/12 pt-5 text-xs leading-relaxed text-[#57534E]">
              {CHURCH_DATA.generosity.transparencyNote}
            </p>
            <p className="mt-2 text-xs font-semibold text-[#0A2540] tabular-nums">
              Titular: {CHURCH_DATA.identity.legalHolder} · RUC {CHURCH_DATA.identity.ruc}
            </p>
          </motion.div>

          <motion.div {...getRevealProps(reduce, 0.08)} className="lg:col-span-7">
            <div className="divide-y divide-[#0A2540]/12 rounded-xl border border-[#0A2540]/12 bg-white">
              {/* Yape / Plin row */}
              <div className="p-6 sm:p-7">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-bold tracking-wide text-[#7C5800] uppercase">
                      {CHURCH_DATA.generosity.yapePlin.label}
                    </p>
                    <p className="mt-1 font-display text-2xl font-semibold text-[#0A2540] tabular-nums">
                      {CHURCH_DATA.generosity.yapePlin.numberDisplay}
                    </p>
                    <p className="mt-1 text-xs text-[#57534E]">
                      {CHURCH_DATA.generosity.yapePlin.holder}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      void handleCopy('yape', CHURCH_DATA.generosity.yapePlin.numberRaw)
                    }
                    aria-label="Copiar número de Yape o Plin"
                    className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-md border border-[#003B73] bg-[#003B73] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#004A8F] active:scale-[0.98] transition-[background-color,transform] duration-150"
                  >
                    {copiedId === 'yape' ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>Copiar número</span>
                      </>
                    )}
                  </button>
                </div>

                <p className="mt-3 text-xs text-[#57534E]">
                  {CHURCH_DATA.generosity.yapePlin.qrAvailabilityNote}
                </p>

                {copyErrorId === 'yape' && (
                  <p
                    role="alert"
                    className="mt-2 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>No se pudo acceder al portapapeles. Selecciona y copia el número manualmente.</span>
                  </p>
                )}
              </div>

              {/* Bank account rows */}
              {CHURCH_DATA.generosity.accounts.map((acc) => {
                const accKey = `${acc.id}-acc`;
                const cciKey = `${acc.id}-cci`;
                const isAccCopied = copiedId === accKey;
                const isCciCopied = copiedId === cciKey;

                return (
                  <div key={acc.id} className="p-6 sm:p-7">
                    <p className="font-display text-lg font-semibold text-[#0A2540]">
                      {acc.bank}
                    </p>

                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between gap-3 rounded-lg border border-[#0A2540]/12 bg-[#FAF7F2] px-4 py-2.5">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#57534E]">
                            Número de cuenta
                          </p>
                          <p className="break-all text-sm font-bold text-[#0A2540] tabular-nums">
                            {acc.accountNumber}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleCopy(accKey, acc.accountNumber)}
                          aria-label={`Copiar número de cuenta de ${acc.bank}`}
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[#0A2540]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] hover:bg-[#F2ECE1] transition-colors"
                        >
                          {isAccCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#003B73]" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copiar</span>
                            </>
                          )}
                        </button>
                      </div>

                      <div className="flex items-center justify-between gap-3 rounded-lg border border-[#0A2540]/12 bg-[#FAF7F2] px-4 py-2.5">
                        <div className="min-w-0">
                          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#57534E]">
                            Código Interbancario (CCI)
                          </p>
                          <p className="break-all text-sm font-bold text-[#0A2540] tabular-nums">
                            {acc.cci}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => void handleCopy(cciKey, acc.cci)}
                          aria-label={`Copiar CCI de ${acc.bank}`}
                          className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-md border border-[#0A2540]/20 bg-white px-3.5 py-2 text-xs font-semibold text-[#0A2540] hover:bg-[#F2ECE1] transition-colors"
                        >
                          {isCciCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-[#003B73]" aria-hidden="true" />
                              <span>Copiado</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Copiar CCI</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    {(copyErrorId === accKey || copyErrorId === cciKey) && (
                      <p
                        role="alert"
                        className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>
                          No se pudo acceder al portapapeles. Selecciona y copia el código manualmente.
                        </span>
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="sr-only" role="status" aria-live="polite">
                {copiedId ? 'Dato copiado al portapapeles.' : ''}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
