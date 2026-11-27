import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, CheckCircle2, Clock, MapPin } from 'lucide-react';
import { CHURCH_DATA, type ChurchEvent, type ContactReason } from '../data/churchData';
import { track } from '../lib/analytics';
import { getRevealProps, motionTokens } from '../lib/motionTokens';

interface EventsSectionProps {
  onSelectContactPrefill: (reason: ContactReason, message: string) => void;
}

export const EventsSection: React.FC<EventsSectionProps> = ({
  onSelectContactPrefill,
}) => {
  const [activeEventId, setActiveEventId] = useState<string | null>(null);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpGuests, setRsvpGuests] = useState('1');
  const [rsvpError, setRsvpError] = useState('');
  const [reservedIds, setReservedIds] = useState<Record<string, { name: string; guests: string }>>(
    {},
  );
  const reduce = useReducedMotion();

  const handleOpenPanel = (evt: ChurchEvent) => {
    if (activeEventId === evt.id) {
      setActiveEventId(null);
      setRsvpError('');
      return;
    }
    setActiveEventId(evt.id);
    setRsvpName('');
    setRsvpGuests('1');
    setRsvpError('');
    track('event_rsvp', { event_id: evt.id, event_title: evt.title, stage: 'panel_opened' });
  };

  const handleQuickRsvp = (e: React.FormEvent, evt: ChurchEvent) => {
    e.preventDefault();
    if (rsvpName.trim().length < 2) {
      setRsvpError('Ingresa tu nombre para reservar tu cupo.');
      return;
    }
    setRsvpError('');
    setReservedIds((prev) => ({
      ...prev,
      [evt.id]: { name: rsvpName.trim(), guests: rsvpGuests },
    }));
    track('event_rsvp', {
      event_id: evt.id,
      event_title: evt.title,
      guests: Number(rsvpGuests),
      stage: 'confirmed',
    });
    setActiveEventId(null);
  };

  const handleCancelReservation = (eventId: string) => {
    setReservedIds((prev) => {
      const next = { ...prev };
      delete next[eventId];
      return next;
    });
  };

  return (
    <section
      id="eventos"
      data-nav-surface="white"
      aria-labelledby="events-heading"
      className="border-t border-b border-[#0A2540]/10 bg-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...getRevealProps(reduce)} className="max-w-2xl">
          <h2
            id="events-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl"
          >
            {CHURCH_DATA.events.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#57534E]">
            {CHURCH_DATA.events.subtitle}
          </p>
        </motion.div>

        <div className="mt-10 divide-y divide-[#0A2540]/12 border-t border-b border-[#0A2540]/12">
          {CHURCH_DATA.events.items.map((evt, idx) => {
            const isOpen = activeEventId === evt.id;
            const reservation = reservedIds[evt.id];
            const panelId = `event-rsvp-panel-${evt.id}`;

            return (
              <motion.article
                key={evt.id}
                {...getRevealProps(reduce, idx * 0.05, motionTokens.distance.sm)}
                className="py-8"
              >
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start md:gap-8">
                  <div className="flex items-baseline gap-3 md:col-span-2 md:block">
                    <span className="font-display text-4xl font-semibold leading-none text-[#0A2540] tabular-nums sm:text-5xl">
                      {evt.dayNumber}
                    </span>
                    <span className="block text-xs font-bold tracking-[0.12em] text-[#7C5800] uppercase md:mt-1.5">
                      {evt.monthShort}
                    </span>
                  </div>

                  <div className="md:col-span-7">
                    <p className="text-xs font-semibold text-[#57534E]">
                      {evt.dateBadge} · {evt.spotsNote}
                    </p>
                    <h3 className="mt-1.5 font-display text-2xl font-semibold leading-snug text-[#0A2540]">
                      {evt.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#57534E] sm:text-base">
                      {evt.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs font-medium text-[#1C1917]">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Clock className="h-4 w-4 shrink-0 text-[#003B73]" aria-hidden="true" />
                        <span>{evt.time}</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-4 w-4 shrink-0 text-[#003B73]" aria-hidden="true" />
                        <span>{evt.location}</span>
                      </span>
                    </div>
                  </div>

                  <div className="md:col-span-3 md:flex md:justify-end">
                    <AnimatePresence mode="wait" initial={false}>
                      {reservation ? (
                        <motion.div
                          key="reserved"
                          role="status"
                          initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm }}
                          transition={{
                            duration: reduce
                              ? motionTokens.duration.instant
                              : motionTokens.duration.fast,
                            ease: motionTokens.easing.smooth,
                          }}
                          className="w-full rounded-lg border border-[#0A2540]/18 bg-[#FAF7F2] p-4 text-sm md:max-w-xs"
                        >
                          <p className="flex items-center gap-2 font-semibold text-[#0A2540]">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-[#003B73]"
                              aria-hidden="true"
                            />
                            <span>Cupo reservado</span>
                          </p>
                          <p className="mt-1 text-xs text-[#57534E]">
                            {reservation.name} ({reservation.guests}{' '}
                            {reservation.guests === '1' ? 'persona' : 'personas'})
                          </p>
                          <button
                            type="button"
                            onClick={() => handleCancelReservation(evt.id)}
                            className="mt-2 inline-flex min-h-[44px] items-center text-xs font-semibold text-[#003B73] underline underline-offset-4 hover:text-[#9E1B24]"
                          >
                            Cambiar reserva
                          </button>
                        </motion.div>
                      ) : (
                        <motion.button
                          key="reserve-btn"
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          onClick={() => handleOpenPanel(evt)}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: motionTokens.duration.instant }}
                          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-md border border-[#003B73] bg-white px-5 py-2.5 text-sm font-semibold text-[#003B73] hover:bg-[#003B73] hover:text-white active:scale-[0.98] transition-[background-color,color,transform] duration-150 md:w-auto"
                        >
                          {isOpen ? 'Cerrar reserva' : 'Reservar cupo'}
                        </motion.button>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && !reservation && (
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
                      className="overflow-hidden md:ml-[16.666%]"
                    >
                      <div className="mt-6 rounded-lg border border-[#0A2540]/14 bg-[#FAF7F2] p-5">
                        <form
                          onSubmit={(e) => handleQuickRsvp(e, evt)}
                          noValidate
                          className="grid grid-cols-1 gap-4 sm:grid-cols-12 sm:items-end"
                        >
                          <div className="sm:col-span-5">
                            <label
                              htmlFor={`rsvp-name-${evt.id}`}
                              className="block text-xs font-semibold text-[#0A2540]"
                            >
                              Tu nombre completo
                            </label>
                            <input
                              id={`rsvp-name-${evt.id}`}
                              type="text"
                              value={rsvpName}
                              onChange={(e) => {
                                setRsvpName(e.target.value);
                                if (rsvpError) setRsvpError('');
                              }}
                              placeholder="Tu nombre y apellido"
                              aria-invalid={Boolean(rsvpError)}
                              className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#0A2540]/22 bg-white px-3.5 py-2 text-sm text-[#1C1917] placeholder:text-[#625C57]"
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label
                              htmlFor={`rsvp-guests-${evt.id}`}
                              className="block text-xs font-semibold text-[#0A2540]"
                            >
                              Cantidad de cupos
                            </label>
                            <select
                              id={`rsvp-guests-${evt.id}`}
                              value={rsvpGuests}
                              onChange={(e) => setRsvpGuests(e.target.value)}
                              className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#0A2540]/22 bg-white px-3 py-2 text-sm text-[#1C1917]"
                            >
                              <option value="1">1 persona</option>
                              <option value="2">2 personas</option>
                              <option value="3">3 personas</option>
                              <option value="4">4 o más personas</option>
                            </select>
                          </div>

                          <div className="sm:col-span-4">
                            <button
                              type="submit"
                              className="min-h-[44px] w-full rounded-md bg-[#003B73] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#004A8F] active:scale-[0.98] transition-[background-color,transform] duration-150"
                            >
                              Confirmar cupo
                            </button>
                          </div>
                        </form>

                        {rsvpError && (
                          <p
                            role="alert"
                            className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{rsvpError}</span>
                          </p>
                        )}

                        <div className="mt-4 border-t border-[#0A2540]/10 pt-3">
                          <a
                            href="#contacto"
                            onClick={() => {
                              track('event_rsvp', {
                                event_id: evt.id,
                                event_title: evt.title,
                                stage: 'contact_prefill',
                              });
                              onSelectContactPrefill(
                                'Consulta general',
                                `Hola, deseo más información sobre el evento "${evt.title}" (${evt.dateBadge}).`,
                              );
                            }}
                            className="inline-flex min-h-[44px] items-center text-xs font-semibold text-[#003B73] underline underline-offset-4 hover:text-[#9E1B24]"
                          >
                            ¿Tienes consultas? Escríbenos sobre este evento
                          </a>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
