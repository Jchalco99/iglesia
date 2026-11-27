import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';
import { CHURCH_DATA, type ContactReason } from '../data/churchData';
import { track } from '../lib/analytics';
import {
  validateContactField,
  validateContactForm,
  type ContactFormErrors,
  type ContactFormValues,
} from '../lib/churchUtils';
import { getRevealProps, motionTokens } from '../lib/motionTokens';

export interface ContactPrefill {
  reason: ContactReason;
  message: string;
  nonce: number;
}

interface LocationAndContactSectionProps {
  prefill: ContactPrefill | null;
  onOpenPrivacyPolicy: (triggerEl: HTMLElement | null) => void;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export const LocationAndContactSection: React.FC<
  LocationAndContactSectionProps
> = ({ prefill, onOpenPrivacyPolicy }) => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const reduce = useReducedMotion();

  const [values, setValues] = useState<ContactFormValues>({
    fullName: '',
    phone: '',
    email: '',
    reason: 'Petición de oración',
    message: '',
    privacyAccepted: false,
    honeypot: '',
  });
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ContactFormErrors, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');

  useEffect(() => {
    if (!prefill) return;
    setStatus('idle');
    setValues((prev) => ({
      ...prev,
      reason: prefill.reason,
      message: prefill.message,
    }));
    setErrors((prev) => ({
      ...prev,
      reason: undefined,
      message: undefined,
    }));
  }, [prefill]);

  const handleFieldChange = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K],
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (field in touched && touched[field as keyof ContactFormErrors]) {
      const errKey = field as keyof ContactFormErrors;
      setErrors((prev) => ({
        ...prev,
        [errKey]: validateContactField(errKey, nextValues),
      }));
    }
  };

  const handleFieldBlur = (field: keyof ContactFormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors((prev) => ({
      ...prev,
      [field]: validateContactField(field, values),
    }));
  };

  const performSubmit = async () => {
    if (values.honeypot.trim().length > 0) {
      setStatus('success');
      return;
    }

    const validationErrors = validateContactForm(values);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      phone: true,
      email: true,
      reason: true,
      message: true,
      privacyAccepted: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      window.requestAnimationFrame(() => {
        const firstInvalid = formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]');
        firstInvalid?.focus();
      });
      return;
    }

    setStatus('submitting');

    try {
      await new Promise((resolve) => setTimeout(resolve, 450));
      track('prayer_submit', {
        reason: values.reason,
        has_email: Boolean(values.email.trim()),
      });
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === 'submitting') return;
    void performSubmit();
  };

  const handleNewMessage = () => {
    setStatus('idle');
    setValues({
      fullName: '',
      phone: '',
      email: '',
      reason: 'Petición de oración',
      message: '',
      privacyAccepted: false,
      honeypot: '',
    });
    setErrors({});
    setTouched({});
  };

  const isPrayerRequest = values.reason === 'Petición de oración';

  return (
    <section
      id="ubicacion"
      data-nav-surface="parchment"
      aria-labelledby="location-contact-heading"
      className="bg-[#FAF7F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div {...getRevealProps(reduce)} className="max-w-2xl">
          <h2
            id="location-contact-heading"
            className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl"
          >
            {CHURCH_DATA.location.title}
          </h2>
        </motion.div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Column: Architectural arrival & transit sheet */}
          <motion.div {...getRevealProps(reduce)} className="lg:col-span-6">
            <div className="rounded-xl border border-[#0A2540]/12 bg-white">
              <div className="border-b border-[#0A2540]/12 p-6 sm:p-8">
                <p className="text-xs font-bold tracking-wide text-[#7C5800] uppercase">
                  Templo central en Ate - Santa Anita
                </p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-[#0A2540]">
                  {CHURCH_DATA.location.addressLine}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                  {CHURCH_DATA.location.reference}
                </p>

                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={CHURCH_DATA.location.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md bg-[#003B73] px-4 py-3 text-sm font-semibold text-white hover:bg-[#004A8F] active:scale-[0.98] transition-[background-color,transform] duration-150"
                  >
                    <MapPin className="h-4 w-4 shrink-0 text-[#F4D35E]" aria-hidden="true" />
                    <span>Abrir en Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" aria-hidden="true" />
                  </a>

                  <a
                    href={CHURCH_DATA.location.wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-md border border-[#0A2540]/25 bg-white px-4 py-3 text-sm font-semibold text-[#0A2540] hover:bg-[#F2ECE1] active:scale-[0.98] transition-[background-color,transform] duration-150"
                  >
                    <Navigation className="h-4 w-4 shrink-0 text-[#003B73]" aria-hidden="true" />
                    <span>Ir con Waze</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="divide-y divide-[#0A2540]/10 p-6 text-sm sm:px-8">
                <div className="pb-5 flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#003B73]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0A2540]">Estacionamiento y acceso</p>
                    <p className="mt-1 leading-relaxed text-[#57534E]">
                      {CHURCH_DATA.location.parkingNote}
                    </p>
                  </div>
                </div>

                <div className="py-5 flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#003B73]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#0A2540]">Horarios de reunión</p>
                    <ul className="mt-2 space-y-1.5 text-sm text-[#1C1917]">
                      {CHURCH_DATA.weeklySchedule.map((item) => (
                        <li
                          key={`${item.day}-${item.title}`}
                          className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
                        >
                          <span>
                            <span className="font-semibold text-[#0A2540]">{item.day}:</span>{' '}
                            {item.title}
                          </span>
                          <span className="shrink-0 text-xs font-medium text-[#57534E] tabular-nums">
                            {item.times}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2.5 text-xs text-[#57534E]">
                      {CHURCH_DATA.location.officeHours}
                    </p>
                  </div>
                </div>

                <div className="pt-5 space-y-2.5">
                  <p className="font-semibold text-[#0A2540]">Contacto directo</p>
                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:gap-6">
                    <a
                      href={CHURCH_DATA.identity.phoneHref}
                      className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[#003B73] underline underline-offset-4 decoration-[#E6C619] hover:text-[#9E1B24] tabular-nums"
                    >
                      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{CHURCH_DATA.identity.phoneDisplay}</span>
                    </a>
                    <a
                      href={`mailto:${CHURCH_DATA.identity.email}`}
                      className="inline-flex min-h-[44px] items-center gap-2 font-medium text-[#003B73] underline underline-offset-4 decoration-[#E6C619] hover:text-[#9E1B24]"
                    >
                      <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{CHURCH_DATA.identity.email}</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact / Prayer Request Form */}
          <motion.div
            id="contacto"
            {...getRevealProps(reduce, 0.08)}
            className="lg:col-span-6 scroll-mt-24"
          >
            <div className="rounded-xl border border-[#0A2540]/14 bg-white p-6 shadow-[0_16px_40px_-20px_rgba(10,37,64,0.14)] sm:p-8">
              <AnimatePresence mode="wait" initial={false}>
                {status === 'success' ? (
                  <motion.div
                    key="contact-success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm }}
                    transition={{
                      duration: reduce ? motionTokens.duration.instant : motionTokens.duration.normal,
                      ease: motionTokens.easing.smooth,
                    }}
                    className="py-4"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2ECE1]">
                      <CheckCircle2 className="h-6 w-6 text-[#003B73]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#0A2540]">
                      Hemos recibido tu mensaje, {values.fullName.trim().split(/\s+/)[0]}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#57534E]">
                      {isPrayerRequest
                        ? 'Nuestro equipo pastoral estará orando por tu petición con total confidencialidad y se pondrá en contacto contigo si necesitas acompañamiento.'
                        : 'Gracias por escribirnos. Un miembro de nuestro equipo se comunicará contigo en horario de atención pastoral.'}
                    </p>
                    <button
                      type="button"
                      onClick={handleNewMessage}
                      className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#0A2540]/25 px-5 py-2.5 text-sm font-semibold text-[#0A2540] hover:bg-[#F2ECE1] transition-colors"
                    >
                      Enviar otro mensaje
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="contact-form"
                    initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm }}
                    transition={{
                      duration: reduce ? motionTokens.duration.instant : motionTokens.duration.fast,
                      ease: motionTokens.easing.smooth,
                    }}
                  >
                    <div className="border-b border-[#0A2540]/10 pb-5">
                      <h3 className="font-display text-2xl font-semibold text-[#0A2540]">
                        Contáctanos o envía tu petición de oración
                      </h3>
                      <p className="mt-1.5 text-sm text-[#57534E]">
                        Escríbenos para orar por ti, solicitar materiales de discipulado o agendar consejería.
                      </p>
                    </div>

                    {status === 'error' && (
                      <div
                        role="alert"
                        className="mt-5 flex items-start gap-3 rounded-md border border-[#9E1B24]/30 bg-red-50 p-4 text-sm text-[#9E1B24]"
                      >
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <div>
                          <p className="font-semibold">No pudimos enviar tu mensaje ahora.</p>
                          <button
                            type="button"
                            onClick={() => void performSubmit()}
                            className="mt-2 inline-flex min-h-[44px] items-center gap-1.5 font-semibold underline underline-offset-4"
                          >
                            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Intentar nuevamente</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="contact-fax-number">No llenar este campo</label>
                        <input
                          id="contact-fax-number"
                          name="fax"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={values.honeypot}
                          onChange={(e) => handleFieldChange('honeypot', e.target.value)}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-full-name"
                          className="block text-sm font-semibold text-[#0A2540]"
                        >
                          Nombre completo{' '}
                          <span className="text-[#9E1B24]" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="contact-full-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Tu nombre y apellido"
                          value={values.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          onBlur={() => handleFieldBlur('fullName')}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={
                            errors.fullName ? 'contact-full-name-error' : undefined
                          }
                          className={`mt-1.5 block min-h-[44px] w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#625C57] bg-[#FAF7F2] focus:bg-white transition-colors ${
                            errors.fullName ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="contact-full-name-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-phone"
                            className="block text-sm font-semibold text-[#0A2540]"
                          >
                            Celular (+51){' '}
                            <span className="text-[#9E1B24]" aria-hidden="true">*</span>
                          </label>
                          <div className="mt-1.5 flex">
                            <span className="inline-flex min-h-[44px] items-center rounded-l-md border border-r-0 border-[#0A2540]/22 bg-[#F2ECE1] px-3 text-sm font-semibold text-[#0A2540] tabular-nums">
                              +51
                            </span>
                            <input
                              id="contact-phone"
                              name="phone"
                              type="tel"
                              inputMode="numeric"
                              required
                              autoComplete="tel-national"
                              placeholder="999 000 000"
                              value={values.phone}
                              onChange={(e) => handleFieldChange('phone', e.target.value)}
                              onBlur={() => handleFieldBlur('phone')}
                              aria-invalid={Boolean(errors.phone)}
                              aria-describedby={
                                errors.phone ? 'contact-phone-error' : undefined
                              }
                              className={`block min-h-[44px] w-full rounded-r-md border px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#625C57] bg-[#FAF7F2] focus:bg-white tabular-nums ${
                                errors.phone ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                              }`}
                            />
                          </div>
                          {errors.phone && (
                            <p
                              id="contact-phone-error"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.phone}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-sm font-semibold text-[#0A2540]"
                          >
                            Correo electrónico{' '}
                            <span className="font-normal text-[#57534E]">(opcional)</span>
                          </label>
                          <input
                            id="contact-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="tu.correo@ejemplo.com"
                            value={values.email}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                            onBlur={() => handleFieldBlur('email')}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={
                              errors.email ? 'contact-email-error' : undefined
                            }
                            className={`mt-1.5 block min-h-[44px] w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#625C57] bg-[#FAF7F2] focus:bg-white ${
                              errors.email ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                            }`}
                          />
                          {errors.email && (
                            <p
                              id="contact-email-error"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.email}</span>
                            </p>
                          )}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-reason"
                          className="block text-sm font-semibold text-[#0A2540]"
                        >
                          Motivo <span className="text-[#9E1B24]" aria-hidden="true">*</span>
                        </label>
                        <select
                          id="contact-reason"
                          name="reason"
                          required
                          value={values.reason}
                          onChange={(e) => handleFieldChange('reason', e.target.value)}
                          onBlur={() => handleFieldBlur('reason')}
                          aria-invalid={Boolean(errors.reason)}
                          aria-describedby={errors.reason ? 'contact-reason-error' : undefined}
                          className={`mt-1.5 block min-h-[44px] w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1C1917] bg-[#FAF7F2] focus:bg-white ${
                            errors.reason ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                          }`}
                        >
                          {CHURCH_DATA.location.contactReasons.map((reason) => (
                            <option key={reason} value={reason}>
                              {reason}
                            </option>
                          ))}
                        </select>
                        {errors.reason && (
                          <p
                            id="contact-reason-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.reason}</span>
                          </p>
                        )}
                      </div>

                      <AnimatePresence initial={false}>
                        {isPrayerRequest && (
                          <motion.div
                            key="prayer-privacy-note"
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
                            <div
                              role="note"
                              className="flex items-start gap-3 rounded-lg border border-[#0A2540]/14 bg-[#F2ECE1] p-4 text-xs leading-relaxed text-[#1C1917]"
                            >
                              <ShieldCheck
                                className="mt-0.5 h-4 w-4 shrink-0 text-[#003B73]"
                                aria-hidden="true"
                              />
                              <p>
                                <strong className="font-semibold text-[#0A2540]">
                                  Nota de privacidad:
                                </strong>{' '}
                                Las peticiones de oración pueden incluir información sensible sobre
                                salud o fe. Serán tratadas con confidencialidad y leídas únicamente por
                                el equipo pastoral.
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <div>
                        <label
                          htmlFor="contact-message"
                          className="block text-sm font-semibold text-[#0A2540]"
                        >
                          Mensaje <span className="text-[#9E1B24]" aria-hidden="true">*</span>
                        </label>
                        <textarea
                          id="contact-message"
                          name="message"
                          rows={4}
                          required
                          placeholder={
                            isPrayerRequest
                              ? 'Escribe aquí tu motivo de oración.'
                              : 'Cuéntanos en qué podemos ayudarte.'
                          }
                          value={values.message}
                          onChange={(e) => handleFieldChange('message', e.target.value)}
                          onBlur={() => handleFieldBlur('message')}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={
                            errors.message ? 'contact-message-error' : undefined
                          }
                          className={`mt-1.5 block w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#625C57] bg-[#FAF7F2] focus:bg-white ${
                            errors.message ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                          }`}
                        />
                        {errors.message && (
                          <p
                            id="contact-message-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.message}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <div className="flex items-start gap-3">
                          <input
                            id="contact-privacy"
                            name="privacyAccepted"
                            type="checkbox"
                            checked={values.privacyAccepted}
                            onChange={(e) =>
                              handleFieldChange('privacyAccepted', e.target.checked)
                            }
                            onBlur={() => handleFieldBlur('privacyAccepted')}
                            aria-invalid={Boolean(errors.privacyAccepted)}
                            aria-describedby={
                              errors.privacyAccepted ? 'contact-privacy-error' : undefined
                            }
                            className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#0A2540]/40 accent-[#003B73]"
                          />
                          <label
                            htmlFor="contact-privacy"
                            className="text-xs leading-relaxed text-[#57534E]"
                          >
                            He leído y acepto la{' '}
                            <button
                              type="button"
                              onClick={(e) => onOpenPrivacyPolicy(e.currentTarget)}
                              className="font-semibold text-[#003B73] underline underline-offset-2 hover:text-[#9E1B24]"
                            >
                              Política de Privacidad
                            </button>{' '}
                            y doy mi consentimiento expreso para el tratamiento de mis datos
                            (incluidos datos sensibles en peticiones de oración) conforme a la
                            Ley N.° 29733.
                          </label>
                        </div>
                        {errors.privacyAccepted && (
                          <p
                            id="contact-privacy-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.privacyAccepted}</span>
                          </p>
                        )}
                      </div>

                      <button
                        type="submit"
                        disabled={status === 'submitting'}
                        className="min-h-[48px] w-full rounded-md bg-[#003B73] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#004A8F] active:scale-[0.98] disabled:opacity-70 transition-[background-color,transform] duration-150"
                      >
                        {status === 'submitting'
                          ? 'Enviando mensaje...'
                          : isPrayerRequest
                            ? 'Enviar petición de oración'
                            : 'Enviar mensaje'}
                      </button>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
