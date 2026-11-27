export interface SundayOption {
  value: string; // YYYY-MM-DD in Lima timezone
  label: string; // e.g., "Domingo 29 de noviembre"
  isThisWeek: boolean;
}

export interface LimaServiceStatus {
  isLive: boolean;
  badgeText: string;
  subText: string;
}

export interface VisitFormValues {
  fullName: string;
  phone: string;
  visitDate: string;
  serviceTime: string;
  bringingChildren: boolean;
  childrenDetails: string;
  email: string;
  privacyAccepted: boolean;
  honeypot: string;
}

export interface VisitFormErrors {
  fullName?: string;
  phone?: string;
  visitDate?: string;
  serviceTime?: string;
  email?: string;
  privacyAccepted?: string;
}

export interface ContactFormValues {
  fullName: string;
  phone: string;
  email: string;
  reason: string;
  message: string;
  privacyAccepted: boolean;
  honeypot: string;
}

export interface ContactFormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  reason?: string;
  message?: string;
  privacyAccepted?: string;
}

const SPANISH_MONTHS = [
  'enero',
  'febrero',
  'marzo',
  'abril',
  'mayo',
  'junio',
  'julio',
  'agosto',
  'septiembre',
  'octubre',
  'noviembre',
  'diciembre',
];

const LIMA_OFFSET_MINUTES = -5 * 60; // Peru does not observe DST (UTC-5 year-round)

/**
 * Converts any Date into its wall-clock components in Lima, Peru (UTC-5).
 */
export function getLimaDateParts(date: Date = new Date()): {
  year: number;
  month: number; // 0-indexed
  day: number;
  dayOfWeek: number; // 0 = Sunday ... 6 = Saturday
  hours: number;
  minutes: number;
} {
  const utcMs = date.getTime() + date.getTimezoneOffset() * 60_000;
  const limaDate = new Date(utcMs + LIMA_OFFSET_MINUTES * 60_000);
  return {
    year: limaDate.getFullYear(),
    month: limaDate.getMonth(),
    day: limaDate.getDate(),
    dayOfWeek: limaDate.getDay(),
    hours: limaDate.getHours(),
    minutes: limaDate.getMinutes(),
  };
}

/**
 * Returns the next `count` upcoming Sundays in Lima time (default 6).
 * If today is Sunday before 12:00 PM Lima time, today is included as the first Sunday;
 * otherwise starts from next Sunday.
 */
export function getUpcomingSundays(
  referenceDate: Date = new Date(),
  count = 6,
): SundayOption[] {
  const lima = getLimaDateParts(referenceDate);
  let daysUntilNextSunday = (7 - lima.dayOfWeek) % 7;

  // If it's already Sunday past 11:30 AM Lima time, skip today and start next Sunday
  if (lima.dayOfWeek === 0 && (lima.hours > 11 || (lima.hours === 11 && lima.minutes >= 30))) {
    daysUntilNextSunday = 7;
  }

  const options: SundayOption[] = [];

  for (let i = 0; i < count; i++) {
    const targetUtc = new Date(
      Date.UTC(lima.year, lima.month, lima.day + daysUntilNextSunday + i * 7, 12, 0, 0),
    );
    const yyyy = targetUtc.getUTCFullYear();
    const mm = String(targetUtc.getUTCMonth() + 1).padStart(2, '0');
    const dd = String(targetUtc.getUTCDate()).padStart(2, '0');
    const monthName = SPANISH_MONTHS[targetUtc.getUTCMonth()];
    const dayNum = targetUtc.getUTCDate();

    const prefix = i === 0 ? 'Este domingo' : 'Domingo';
    options.push({
      value: `${yyyy}-${mm}-${dd}`,
      label: `${prefix} ${dayNum} de ${monthName}`,
      isThisWeek: i === 0,
    });
  }

  return options;
}

/**
 * Determines whether the Sunday worship service is live right now in Lima (UTC-5).
 * Live window: Sunday 09:00 to 12:30 (inclusive of 09:00, exclusive of 12:31).
 */
export function getLimaServiceStatus(now: Date = new Date()): LimaServiceStatus {
  const lima = getLimaDateParts(now);
  const minutesOfDay = lima.hours * 60 + lima.minutes;
  const isSundayLiveWindow =
    lima.dayOfWeek === 0 && minutesOfDay >= 9 * 60 && minutesOfDay <= 12 * 60 + 30;

  if (isSundayLiveWindow) {
    return {
      isLive: true,
      badgeText: '● EN VIVO AHORA',
      subText: 'Transmisión en directo desde nuestro templo en Lima',
    };
  }

  return {
    isLive: false,
    badgeText: 'Próximo culto: Domingo 9:00 AM',
    subText: 'Transmisión en vivo todos los domingos (hora de Lima, UTC-5)',
  };
}

/**
 * Normalizes a Peruvian mobile number by removing spaces, hyphens, parentheses,
 * and an optional leading +51 or 51 prefix.
 */
export function normalizePeruvianPhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.length === 11 && digits.startsWith('51')) {
    return digits.slice(2);
  }
  return digits;
}

/**
 * Validates that a Peruvian mobile number has exactly 9 digits starting with 9.
 */
export function isValidPeruvianPhone(raw: string): boolean {
  const normalized = normalizePeruvianPhone(raw);
  return /^9\d{8}$/.test(normalized);
}

export function isValidOptionalEmail(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
}

export function validateVisitField(
  field: keyof VisitFormErrors,
  values: VisitFormValues,
  allowedSundayValues: string[],
): string | undefined {
  switch (field) {
    case 'fullName':
      if (!values.fullName.trim()) {
        return 'Por favor, ingresa tu nombre completo.';
      }
      if (values.fullName.trim().length < 2) {
        return 'El nombre debe tener al menos 2 caracteres.';
      }
      return undefined;
    case 'phone':
      if (!values.phone.trim()) {
        return 'Ingresa tu número de celular o WhatsApp.';
      }
      if (!isValidPeruvianPhone(values.phone)) {
        return 'Ingresa un celular peruano válido de 9 dígitos que empiece en 9 (ej. 987 654 321).';
      }
      return undefined;
    case 'visitDate':
      if (!values.visitDate) {
        return 'Selecciona el domingo en que planeas visitarnos.';
      }
      if (allowedSundayValues.length > 0 && !allowedSundayValues.includes(values.visitDate)) {
        return 'Por favor, elige uno de los próximos domingos disponibles.';
      }
      return undefined;
    case 'serviceTime':
      if (!values.serviceTime) {
        return 'Elige el horario de culto de tu preferencia.';
      }
      return undefined;
    case 'email':
      if (!isValidOptionalEmail(values.email)) {
        return 'El formato del correo electrónico no es válido.';
      }
      return undefined;
    case 'privacyAccepted':
      if (!values.privacyAccepted) {
        return 'Debes aceptar la Política de Privacidad para registrar tu visita.';
      }
      return undefined;
  }
}

export function validateVisitForm(
  values: VisitFormValues,
  allowedSundayValues: string[],
): VisitFormErrors {
  const fields: Array<keyof VisitFormErrors> = [
    'fullName',
    'phone',
    'visitDate',
    'serviceTime',
    'email',
    'privacyAccepted',
  ];
  const errors: VisitFormErrors = {};
  for (const field of fields) {
    const err = validateVisitField(field, values, allowedSundayValues);
    if (err) errors[field] = err;
  }
  return errors;
}

export function validateContactField(
  field: keyof ContactFormErrors,
  values: ContactFormValues,
): string | undefined {
  switch (field) {
    case 'fullName':
      if (!values.fullName.trim()) {
        return 'Por favor, ingresa tu nombre completo.';
      }
      if (values.fullName.trim().length < 2) {
        return 'El nombre debe tener al menos 2 caracteres.';
      }
      return undefined;
    case 'phone':
      if (!values.phone.trim()) {
        return 'Ingresa tu número de celular para poder responderte.';
      }
      if (!isValidPeruvianPhone(values.phone)) {
        return 'Ingresa un celular peruano válido de 9 dígitos que empiece en 9.';
      }
      return undefined;
    case 'email':
      if (!isValidOptionalEmail(values.email)) {
        return 'El formato del correo electrónico no es válido.';
      }
      return undefined;
    case 'reason':
      if (!values.reason.trim()) {
        return 'Selecciona el motivo de tu mensaje.';
      }
      return undefined;
    case 'message':
      if (!values.message.trim()) {
        return 'Escribe tu mensaje o petición de oración.';
      }
      if (values.message.trim().length < 8) {
        return 'Cuéntanos brevemente un poco más (mínimo 8 caracteres).';
      }
      return undefined;
    case 'privacyAccepted':
      if (!values.privacyAccepted) {
        return 'Necesitamos tu consentimiento expreso (Ley N.° 29733) para recibir tu mensaje.';
      }
      return undefined;
  }
}

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const fields: Array<keyof ContactFormErrors> = [
    'fullName',
    'phone',
    'email',
    'reason',
    'message',
    'privacyAccepted',
  ];
  const errors: ContactFormErrors = {};
  for (const field of fields) {
    const err = validateContactField(field, values);
    if (err) errors[field] = err;
  }
  return errors;
}

export function buildWhatsAppUrl(whatsappDigitsWithCountry: string, message: string): string {
  const cleanNumber = whatsappDigitsWithCountry.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}
