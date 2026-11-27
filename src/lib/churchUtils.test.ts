import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWhatsAppUrl,
  getLimaServiceStatus,
  getUpcomingSundays,
  isValidPeruvianPhone,
  normalizePeruvianPhone,
  validateContactForm,
  validateVisitForm,
} from './churchUtils';

test('getUpcomingSundays returns 6 future Sundays starting from next Sunday on a weekday', () => {
  // Tuesday 2026-11-24 15:00 UTC -> Tuesday 10:00 AM Lima time
  const tuesday = new Date('2026-11-24T15:00:00Z');
  const sundays = getUpcomingSundays(tuesday, 6);

  assert.equal(sundays.length, 6);
  assert.equal(sundays[0].value, '2026-11-29');
  assert.equal(sundays[0].isThisWeek, true);
  assert.equal(sundays[1].value, '2026-12-06');
  assert.equal(sundays[5].value, '2027-01-03');

  // Verify every returned date is indeed a Sunday (day 0 in UTC)
  for (const s of sundays) {
    const d = new Date(`${s.value}T12:00:00Z`);
    assert.equal(d.getUTCDay(), 0, `${s.value} should be a Sunday`);
  }
});

test('getUpcomingSundays includes today on Sunday morning before 11:30 AM Lima and skips after 11:30 AM', () => {
  // Sunday 2026-11-29 08:30 AM Lima = 13:30 UTC
  const sundayMorning = new Date('2026-11-29T13:30:00Z');
  const morningOptions = getUpcomingSundays(sundayMorning, 6);
  assert.equal(morningOptions[0].value, '2026-11-29');

  // Sunday 2026-11-29 12:00 PM Lima = 17:00 UTC
  const sundayNoon = new Date('2026-11-29T17:00:00Z');
  const noonOptions = getUpcomingSundays(sundayNoon, 6);
  assert.equal(noonOptions[0].value, '2026-12-06');
});

test('getLimaServiceStatus detects live window strictly on Sunday 09:00-12:30 Lima (UTC-5)', () => {
  // Sunday 2026-11-29 10:15 AM Lima = 15:15 UTC -> LIVE
  const liveMoment = new Date('2026-11-29T15:15:00Z');
  const liveStatus = getLimaServiceStatus(liveMoment);
  assert.equal(liveStatus.isLive, true);
  assert.equal(liveStatus.badgeText, '● EN VIVO AHORA');

  // Sunday 2026-11-29 08:59 AM Lima = 13:59 UTC -> NOT LIVE
  const beforeLive = new Date('2026-11-29T13:59:00Z');
  assert.equal(getLimaServiceStatus(beforeLive).isLive, false);

  // Sunday 2026-11-29 12:31 PM Lima = 17:31 UTC -> NOT LIVE
  const afterLive = new Date('2026-11-29T17:31:00Z');
  assert.equal(getLimaServiceStatus(afterLive).isLive, false);

  // Wednesday 10:15 AM Lima -> NOT LIVE
  const wednesday = new Date('2026-11-25T15:15:00Z');
  const wedStatus = getLimaServiceStatus(wednesday);
  assert.equal(wedStatus.isLive, false);
  assert.equal(wedStatus.badgeText, 'Próximo culto: Domingo 9:00 AM');
});

test('Peruvian mobile phone validation accepts 9 digits starting with 9 and rejects invalid formats', () => {
  assert.equal(normalizePeruvianPhone('+51 987 654 321'), '987654321');
  assert.equal(isValidPeruvianPhone('987654321'), true);
  assert.equal(isValidPeruvianPhone('987 654 321'), true);
  assert.equal(isValidPeruvianPhone('+51 912-345-678'), true);

  assert.equal(isValidPeruvianPhone('887654321'), false); // doesn't start with 9
  assert.equal(isValidPeruvianPhone('98765432'), false); // only 8 digits
  assert.equal(isValidPeruvianPhone('9876543210'), false); // 10 digits
  assert.equal(isValidPeruvianPhone(''), false);
});

test('validateVisitForm flags missing required fields and passes when complete', () => {
  const sundays = ['2026-11-29', '2026-12-06'];

  const invalid = validateVisitForm(
    {
      fullName: '',
      phone: '12345',
      visitDate: '',
      serviceTime: '',
      bringingChildren: false,
      childrenDetails: '',
      email: 'not-an-email',
      privacyAccepted: false,
      honeypot: '',
    },
    sundays,
  );
  assert.ok(invalid.fullName);
  assert.ok(invalid.phone);
  assert.ok(invalid.visitDate);
  assert.ok(invalid.serviceTime);
  assert.ok(invalid.email);
  assert.ok(invalid.privacyAccepted);

  const valid = validateVisitForm(
    {
      fullName: 'María Quispe',
      phone: '987 654 321',
      visitDate: '2026-11-29',
      serviceTime: 'Domingo 9:00 AM',
      bringingChildren: true,
      childrenDetails: '2 niños de 5 y 8 años',
      email: '',
      privacyAccepted: true,
      honeypot: '',
    },
    sundays,
  );
  assert.deepEqual(valid, {});
});

test('validateContactForm enforces privacy consent and message length', () => {
  const errors = validateContactForm({
    fullName: 'Carlos Paredes',
    phone: '991234567',
    email: 'carlos@ejemplo.pe',
    reason: 'Petición de oración',
    message: 'Hola',
    privacyAccepted: false,
    honeypot: '',
  });

  assert.ok(errors.message);
  assert.ok(errors.privacyAccepted);
  assert.equal(errors.fullName, undefined);
  assert.equal(errors.phone, undefined);
});

test('buildWhatsAppUrl encodes message cleanly', () => {
  const url = buildWhatsAppUrl('+51 984 512 390', 'Hola, planeo visitar este domingo');
  assert.equal(
    url,
    'https://wa.me/51984512390?text=Hola%2C%20planeo%20visitar%20este%20domingo',
  );
});
