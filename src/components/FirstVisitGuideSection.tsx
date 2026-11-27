import React, { useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AlertCircle, Calendar, CheckCircle2, MessageCircle, RefreshCw } from 'lucide-react';
import { CHURCH_DATA } from '../data/churchData';
import { track } from '../lib/analytics';
import {
  buildWhatsAppUrl,
  getUpcomingSundays,
  validateVisitField,
  validateVisitForm,
  type VisitFormErrors,
  type VisitFormValues,
} from '../lib/churchUtils';
import { getRevealProps, motionTokens } from '../lib/motionTokens';

interface FirstVisitGuideSectionProps {
  onOpenPrivacyPolicy: (triggerEl: HTMLElement | null) => void;
}

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export const FirstVisitGuideSection: React.FC<FirstVisitGuideSectionProps> = ({
  onOpenPrivacyPolicy,
}) => {
  const upcomingSundays = useMemo(() => getUpcomingSundays(new Date(), 6), []);
  const allowedSundayValues = useMemo(
    () => upcomingSundays.map((s) => s.value),
    [upcomingSundays],
  );

  const formRef = useRef<HTMLFormElement | null>(null);
  const reduce = useReducedMotion();

  const [values, setValues] = useState<VisitFormValues>({
    fullName: '',
    phone: '',
    visitDate: upcomingSundays[0]?.value ?? '',
    serviceTime: CHURCH_DATA.serviceTimeOptions[0],
    bringingChildren: false,
    childrenDetails: '',
    email: '',
    privacyAccepted: false,
    honeypot: '',
  });

  const [errors, setErrors] = useState<VisitFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof VisitFormErrors, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [submittedRecord, setSubmittedRecord] = useState<{
    firstName: string;
    dateLabel: string;
    serviceTime: string;
    bringingChildren: boolean;
    childrenDetails: string;
  } | null>(null);

  const handleFieldChange = <K extends keyof VisitFormValues>(
    field: K,
    value: VisitFormValues[K],
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (field in touched && touched[field as keyof VisitFormErrors]) {
      const errorKey = field as keyof VisitFormErrors;
      const err = validateVisitField(errorKey, nextValues, allowedSundayValues);
      setErrors((prev) => ({ ...prev, [errorKey]: err }));
    }
  };

  const handleFieldBlur = (field: keyof VisitFormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateVisitField(field, values, allowedSundayValues);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const performSubmit = async () => {
    if (values.honeypot.trim().length > 0) {
      setStatus('success');
      return;
    }

    const validationErrors = validateVisitForm(values, allowedSundayValues);
    setErrors(validationErrors);
    setTouched({
      fullName: true,
      phone: true,
      visitDate: true,
      serviceTime: true,
      email: true,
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

      const selectedSunday = upcomingSundays.find((s) => s.value === values.visitDate);
      const firstName = values.fullName.trim().split(/\s+/)[0] || values.fullName.trim();

      setSubmittedRecord({
        firstName,
        dateLabel: selectedSunday?.label ?? values.visitDate,
        serviceTime: values.serviceTime,
        bringingChildren: values.bringingChildren,
        childrenDetails: values.childrenDetails.trim(),
      });

      track('visit_submit', {
        visit_date: values.visitDate,
        service_time: values.serviceTime,
        bringing_children: values.bringingChildren,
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

  const whatsappConfirmUrl = useMemo(() => {
    if (!submittedRecord) return '#';
    const kidsText = submittedRecord.bringingChildren
      ? submittedRecord.childrenDetails
        ? ` Voy con niños (${submittedRecord.childrenDetails}).`
        : ' Voy con niños.'
      : '';
    const msg = `Hola, soy ${values.fullName.trim()}. Acabo de planificar mi primera visita para ${submittedRecord.dateLabel} en el culto de ${submittedRecord.serviceTime}.${kidsText}`;
    return buildWhatsAppUrl(CHURCH_DATA.identity.whatsappNumber, msg);
  }, [submittedRecord, values.fullName]);

  const handleReset = () => {
    setStatus('idle');
    setSubmittedRecord(null);
    setValues({
      fullName: '',
      phone: '',
      visitDate: upcomingSundays[0]?.value ?? '',
      serviceTime: CHURCH_DATA.serviceTimeOptions[0],
      bringingChildren: false,
      childrenDetails: '',
      email: '',
      privacyAccepted: false,
      honeypot: '',
    });
    setErrors({});
    setTouched({});
  };

  const isSuccess = status === 'success' && Boolean(submittedRecord);

  return (
    <section
      id="planifica-visita"
      data-nav-surface="parchment"
      aria-labelledby="first-visit-heading"
      className="bg-[#FAF7F2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start lg:gap-14">
          <motion.div {...getRevealProps(reduce)} className="lg:col-span-5">
            <h2
              id="first-visit-heading"
              className="font-display text-3xl font-semibold tracking-tight text-[#0A2540] sm:text-4xl"
            >
              {CHURCH_DATA.firstVisit.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#57534E]">
              {CHURCH_DATA.firstVisit.subtitle}
            </p>

            <ul className="mt-10 divide-y divide-[#0A2540]/12 border-t border-b border-[#0A2540]/12">
              {CHURCH_DATA.firstVisit.steps.map((step) => (
                <li key={step.id} className="py-5">
                  <h3 className="font-display text-lg font-semibold text-[#0A2540]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...getRevealProps(reduce, 0.08)}
            className="lg:col-span-7"
          >
            <div className="rounded-xl border border-[#0A2540]/14 bg-white p-6 shadow-[0_16px_40px_-20px_rgba(10,37,64,0.14)] sm:p-8 lg:p-10">
              <AnimatePresence mode="wait" initial={false}>
                {isSuccess && submittedRecord ? (
                  <motion.div
                    key="visit-success"
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, y: reduce ? 0 : motionTokens.distance.sm }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: reduce ? 0 : -motionTokens.distance.sm }}
                    transition={{
                      duration: reduce ? motionTokens.duration.instant : motionTokens.duration.normal,
                      ease: motionTokens.easing.smooth,
                    }}
                    className="py-2"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F2ECE1] text-[#003B73]">
                      <CheckCircle2 className="h-6 w-6 text-[#003B73]" aria-hidden="true" />
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-[#0A2540]">
                      Te esperamos este domingo, {submittedRecord.firstName}
                    </h3>
                    <p className="mt-3 text-base leading-relaxed text-[#57534E]">
                      Nuestro equipo de bienvenida te recibirá en la puerta principal y te
                      ayudará con todo lo que necesites.
                    </p>

                    <dl className="mt-6 space-y-2.5 rounded-lg border border-[#0A2540]/12 bg-[#FAF7F2] p-5 text-sm">
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#57534E]">Fecha elegida</dt>
                        <dd className="text-right font-semibold text-[#0A2540]">
                          {submittedRecord.dateLabel}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#57534E]">Horario</dt>
                        <dd className="text-right font-semibold text-[#0A2540] tabular-nums">
                          {submittedRecord.serviceTime}
                        </dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt className="text-[#57534E]">Dirección</dt>
                        <dd className="text-right font-semibold text-[#0A2540]">
                          {CHURCH_DATA.location.addressLine}
                        </dd>
                      </div>
                      {submittedRecord.bringingChildren && (
                        <div className="flex justify-between gap-4">
                          <dt className="text-[#57534E]">IEPJ Kids</dt>
                          <dd className="text-right font-semibold text-[#0A2540]">
                            {submittedRecord.childrenDetails || 'Reservaremos espacio para niños'}
                          </dd>
                        </div>
                      )}
                    </dl>

                    <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                      <a
                        href={whatsappConfirmUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => track('whatsapp_click', { source: 'visit_success_confirm' })}
                        className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-md bg-[#003B73] px-5 py-3 text-sm font-semibold text-white hover:bg-[#004A8F] active:scale-[0.98] transition-[background-color,transform] duration-150"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Confirmar por WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleReset}
                        className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#0A2540]/25 px-4 py-3 text-sm font-semibold text-[#0A2540] hover:bg-[#F2ECE1] active:scale-[0.98] transition-[background-color,transform] duration-150"
                      >
                        Registrar otra visita
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="visit-form"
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
                        Planifica tu visita
                      </h3>
                      <p className="mt-1.5 text-sm text-[#57534E]">
                        Déjanos tus datos para recibirte en la puerta y reservar un lugar este domingo.
                      </p>
                    </div>

                    {status === 'error' && (
                      <div
                        role="alert"
                        className="mt-5 flex items-start gap-3 rounded-md border border-[#9E1B24]/30 bg-red-50 p-4 text-sm text-[#9E1B24]"
                      >
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                        <div className="flex-1">
                          <p className="font-semibold">
                            No pudimos completar tu registro en este momento.
                          </p>
                          <p className="mt-1">
                            Tus datos siguen en el formulario. Intenta enviarlo nuevamente.
                          </p>
                          <button
                            type="button"
                            onClick={() => void performSubmit()}
                            className="mt-2.5 inline-flex min-h-[44px] items-center gap-1.5 font-semibold underline underline-offset-4"
                          >
                            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Reintentar envío</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <form ref={formRef} onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                      <div className="hidden" aria-hidden="true">
                        <label htmlFor="visit-company-website">No completar este campo</label>
                        <input
                          id="visit-company-website"
                          name="website"
                          type="text"
                          tabIndex={-1}
                          autoComplete="off"
                          value={values.honeypot}
                          onChange={(e) => handleFieldChange('honeypot', e.target.value)}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="visit-full-name"
                          className="block text-sm font-semibold text-[#0A2540]"
                        >
                          Nombre completo <span className="text-[#9E1B24]" aria-hidden="true">*</span>
                        </label>
                        <input
                          id="visit-full-name"
                          name="fullName"
                          type="text"
                          required
                          autoComplete="name"
                          placeholder="Tu nombre y apellido"
                          value={values.fullName}
                          onChange={(e) => handleFieldChange('fullName', e.target.value)}
                          onBlur={() => handleFieldBlur('fullName')}
                          aria-invalid={Boolean(errors.fullName)}
                          aria-describedby={errors.fullName ? 'visit-full-name-error' : undefined}
                          className={`mt-1.5 block min-h-[44px] w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#625C57] bg-[#FAF7F2] focus:bg-white transition-colors ${
                            errors.fullName ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                          }`}
                        />
                        {errors.fullName && (
                          <p
                            id="visit-full-name-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="visit-phone"
                            className="block text-sm font-semibold text-[#0A2540]"
                          >
                            Celular / WhatsApp (+51){' '}
                            <span className="text-[#9E1B24]" aria-hidden="true">*</span>
                          </label>
                          <div className="mt-1.5 flex">
                            <span className="inline-flex min-h-[44px] items-center rounded-l-md border border-r-0 border-[#0A2540]/22 bg-[#F2ECE1] px-3 text-sm font-semibold text-[#0A2540] tabular-nums">
                              +51
                            </span>
                            <input
                              id="visit-phone"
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
                                errors.phone ? 'visit-phone-error' : 'visit-phone-hint'
                              }
                              className={`block min-h-[44px] w-full rounded-r-md border px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#625C57] bg-[#FAF7F2] focus:bg-white transition-colors tabular-nums ${
                                errors.phone ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                              }`}
                            />
                          </div>
                          {errors.phone ? (
                            <p
                              id="visit-phone-error"
                              role="alert"
                              className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                            >
                              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              <span>{errors.phone}</span>
                            </p>
                          ) : (
                            <p id="visit-phone-hint" className="mt-1.5 text-xs text-[#57534E]">
                              Solo para enviarte las indicaciones el sábado previo.
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="visit-email"
                            className="block text-sm font-semibold text-[#0A2540]"
                          >
                            Correo electrónico{' '}
                            <span className="font-normal text-[#57534E]">(opcional)</span>
                          </label>
                          <input
                            id="visit-email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            placeholder="tu.correo@ejemplo.com"
                            value={values.email}
                            onChange={(e) => handleFieldChange('email', e.target.value)}
                            onBlur={() => handleFieldBlur('email')}
                            aria-invalid={Boolean(errors.email)}
                            aria-describedby={errors.email ? 'visit-email-error' : undefined}
                            className={`mt-1.5 block min-h-[44px] w-full rounded-md border px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#625C57] bg-[#FAF7F2] focus:bg-white transition-colors ${
                              errors.email ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                            }`}
                          />
                          {errors.email && (
                            <p
                              id="visit-email-error"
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
                          htmlFor="visit-date"
                          className="block text-sm font-semibold text-[#0A2540]"
                        >
                          Domingo de visita{' '}
                          <span className="text-[#9E1B24]" aria-hidden="true">*</span>
                        </label>
                        <div className="relative mt-1.5">
                          <Calendar
                            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                            aria-hidden="true"
                          />
                          <select
                            id="visit-date"
                            name="visitDate"
                            required
                            value={values.visitDate}
                            onChange={(e) => handleFieldChange('visitDate', e.target.value)}
                            onBlur={() => handleFieldBlur('visitDate')}
                            aria-invalid={Boolean(errors.visitDate)}
                            aria-describedby={errors.visitDate ? 'visit-date-error' : undefined}
                            className={`block min-h-[44px] w-full rounded-md border py-2.5 pl-10 pr-4 text-sm text-[#1C1917] bg-[#FAF7F2] focus:bg-white transition-colors ${
                              errors.visitDate ? 'border-[#9E1B24]' : 'border-[#0A2540]/22'
                            }`}
                          >
                            {upcomingSundays.map((sunday) => (
                              <option key={sunday.value} value={sunday.value}>
                                {sunday.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.visitDate && (
                          <p
                            id="visit-date-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.visitDate}</span>
                          </p>
                        )}
                      </div>

                      <fieldset>
                        <legend className="block text-sm font-semibold text-[#0A2540]">
                          Horario preferido{' '}
                          <span className="text-[#9E1B24]" aria-hidden="true">*</span>
                        </legend>
                        <div
                          className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
                          role="radiogroup"
                          aria-describedby={errors.serviceTime ? 'visit-time-error' : undefined}
                        >
                          {CHURCH_DATA.serviceTimeOptions.map((option) => {
                            const checked = values.serviceTime === option;
                            return (
                              <label
                                key={option}
                                className={`flex min-h-[44px] items-center justify-center gap-2 rounded-md border px-4 py-2.5 text-sm font-semibold transition-colors focus-within:ring-2 focus-within:ring-[#003B73] ${
                                  checked
                                    ? 'border-[#0A2540] bg-[#0A2540] text-white'
                                    : 'border-[#0A2540]/22 bg-[#FAF7F2] text-[#0A2540] hover:bg-[#F2ECE1]'
                                }`}
                              >
                                <input
                                  type="radio"
                                  name="serviceTime"
                                  value={option}
                                  checked={checked}
                                  onChange={() => handleFieldChange('serviceTime', option)}
                                  className="sr-only"
                                />
                                <span className="tabular-nums">{option}</span>
                              </label>
                            );
                          })}
                        </div>
                        {errors.serviceTime && (
                          <p
                            id="visit-time-error"
                            role="alert"
                            className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#9E1B24]"
                          >
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.serviceTime}</span>
                          </p>
                        )}
                      </fieldset>

                      <fieldset>
                        <legend className="block text-sm font-semibold text-[#0A2540]">
                          ¿Vienes con niños?
                        </legend>
                        <div className="mt-2 inline-flex rounded-md border border-[#0A2540]/20 bg-[#FAF7F2] p-1">
                          <button
                            type="button"
                            aria-pressed={!values.bringingChildren}
                            onClick={() => handleFieldChange('bringingChildren', false)}
                            className={`min-h-[44px] rounded px-5 py-2 text-sm font-semibold transition-colors ${
                              !values.bringingChildren
                                ? 'bg-[#0A2540] text-white'
                                : 'text-[#57534E] hover:text-[#0A2540]'
                            }`}
                          >
                            No
                          </button>
                          <button
                            type="button"
                            aria-pressed={values.bringingChildren}
                            onClick={() => handleFieldChange('bringingChildren', true)}
                            className={`min-h-[44px] rounded px-5 py-2 text-sm font-semibold transition-colors ${
                              values.bringingChildren
                                ? 'bg-[#0A2540] text-white'
                                : 'text-[#57534E] hover:text-[#0A2540]'
                            }`}
                          >
                            Sí
                          </button>
                        </div>

                        <AnimatePresence initial={false}>
                          {values.bringingChildren && (
                            <motion.div
                              key="children-details"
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
                              <div className="pt-3">
                                <label
                                  htmlFor="visit-children-details"
                                  className="block text-xs font-semibold text-[#0A2540]"
                                >
                                  ¿Cuántos niños y de qué edades? (opcional)
                                </label>
                                <input
                                  id="visit-children-details"
                                  name="childrenDetails"
                                  type="text"
                                  placeholder="Cantidad y edades aproximadas"
                                  value={values.childrenDetails}
                                  onChange={(e) =>
                                    handleFieldChange('childrenDetails', e.target.value)
                                  }
                                  className="mt-1.5 block min-h-[44px] w-full rounded-md border border-[#0A2540]/22 bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#625C57] focus:bg-white"
                                />
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </fieldset>

                      <div className="pt-1">
                        <div className="flex items-start gap-3">
                          <input
                            id="visit-privacy"
                            name="privacyAccepted"
                            type="checkbox"
                            checked={values.privacyAccepted}
                            onChange={(e) =>
                              handleFieldChange('privacyAccepted', e.target.checked)
                            }
                            onBlur={() => handleFieldBlur('privacyAccepted')}
                            aria-invalid={Boolean(errors.privacyAccepted)}
                            aria-describedby={
                              errors.privacyAccepted ? 'visit-privacy-error' : undefined
                            }
                            className="mt-0.5 h-5 w-5 shrink-0 rounded border-[#0A2540]/40 accent-[#003B73]"
                          />
                          <label
                            htmlFor="visit-privacy"
                            className="text-xs leading-relaxed text-[#57534E]"
                          >
                            Acepto la{' '}
                            <button
                              type="button"
                              onClick={(e) => onOpenPrivacyPolicy(e.currentTarget)}
                              className="font-semibold text-[#003B73] underline underline-offset-2 hover:text-[#9E1B24]"
                            >
                              Política de Privacidad
                            </button>{' '}
                            y autorizo el tratamiento de mis datos personales para coordinar mi
                            visita, conforme a la Ley N.° 29733.
                          </label>
                        </div>
                        {errors.privacyAccepted && (
                          <p
                            id="visit-privacy-error"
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
                        className="min-h-[48px] w-full rounded-md bg-[#E6C619] px-6 py-3.5 text-base font-bold text-[#0A2540] hover:bg-[#D4B410] active:scale-[0.98] disabled:opacity-70 transition-[background-color,transform] duration-150"
                      >
                        {status === 'submitting'
                          ? 'Registrando visita...'
                          : 'Confirmar mi primera visita'}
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
