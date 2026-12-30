import {
  checkRateLimit,
  generateRefCode,
  getBooking,
  getDaySchedule,
  getStorageMode,
  isSlotBooked,
  jsonResponse,
  markBookingCancelled,
  readJsonBody,
  sanitizeText,
  saveBooking,
  sendEmailIfConfigured,
  signBooking,
  verifyBookingToken,
} from './_lib.js';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function getClientIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string') return fwd.split(',')[0].trim();
  return req.socket?.remoteAddress || 'unknown';
}

function formatTimeLabel(timeStr) {
  const m = /^(\d{2}):(\d{2})$/.exec(String(timeStr || ''));
  if (!m) return timeStr || '';
  const h = Number(m[1]);
  const mm = m[2];
  const ampm = h >= 12 ? 'pm' : 'am';
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mm} ${ampm}`;
}

export default async function handler(req, res) {
  // Lookup booking by ref + email OR signed token
  if (req.method === 'GET') {
    const url = new URL(req.url, 'http://localhost');
    const token = url.searchParams.get('token');
    const ref = url.searchParams.get('ref');
    const email = (url.searchParams.get('email') || '').trim().toLowerCase();

    if (token) {
      const payload = verifyBookingToken(token);
      if (!payload) return jsonResponse(res, 404, { error: 'Booking token invalid or expired.' });
      const live = await getBooking(payload.ref);
      return jsonResponse(res, 200, { booking: live || payload, storageMode: getStorageMode() });
    }

    if (!ref || !email) {
      return jsonResponse(res, 400, { error: 'Provide both reference code and email.' });
    }

    const found = await getBooking(ref);
    if (!found || found.email.toLowerCase() !== email) {
      return jsonResponse(res, 404, { error: 'No matching consultation found on this instance.' });
    }
    return jsonResponse(res, 200, { booking: found, storageMode: getStorageMode() });
  }

  // Cancel booking
  if (req.method === 'DELETE' || req.method === 'PATCH') {
    let body = {};
    try {
      body = await readJsonBody(req);
    } catch {
      body = {};
    }
    const url = new URL(req.url, 'http://localhost');
    const token = body.token || url.searchParams.get('token');
    const ref = body.ref || url.searchParams.get('ref');

    let targetRef = ref;
    if (token) {
      const verified = verifyBookingToken(token);
      if (verified) targetRef = verified.ref;
    }
    if (!targetRef) {
      return jsonResponse(res, 400, { error: 'Booking reference required.' });
    }
    const updated = await markBookingCancelled(targetRef);
    return jsonResponse(res, 200, {
      ok: true,
      booking: updated,
      message: `Consultation ${updated.ref} has been cancelled.`,
    });
  }

  // Create booking
  if (req.method !== 'POST') {
    return jsonResponse(res, 405, { error: 'Method not allowed' });
  }

  if (!checkRateLimit(getClientIp(req), 15, 60_000)) {
    return jsonResponse(res, 429, { error: 'Too many requests. Please wait a minute and try again.' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return jsonResponse(res, 400, { error: err.message });
  }

  // Honeypot anti-spam trap
  if (body.website && String(body.website).trim() !== '') {
    return jsonResponse(res, 200, {
      ok: true,
      booking: { ref: 'MD-FILTERED', status: 'confirmed' },
    });
  }

  const name = sanitizeText(body.name, 120);
  const email = sanitizeText(body.email, 160).toLowerCase();
  const phone = sanitizeText(body.phone, 40);
  const topic = sanitizeText(body.topic || 'Not sure yet', 80);
  const visitMode = ['video', 'phone', 'in-clinic'].includes(body.visitMode) ? body.visitMode : 'video';
  const preferredDate = sanitizeText(body.preferredDate, 10);
  const preferredTime = sanitizeText(body.preferredTime, 5);
  const planSummary = sanitizeText(body.planSummary, 240);
  const provider = sanitizeText(body.provider, 80);
  const insurance = sanitizeText(body.insurance, 80);
  const anxietySupport = Boolean(body.anxietySupport);
  const notes = sanitizeText(body.notes, 800);

  const fieldErrors = {};
  if (name.length < 2) fieldErrors.name = 'Please enter your full name.';
  if (!EMAIL_RE.test(email)) fieldErrors.email = 'Please enter a valid email address.';
  if (phone && phone.replace(/\D/g, '').length < 7) {
    fieldErrors.phone = 'Please enter a valid phone number or leave it blank.';
  }

  if (preferredDate) {
    const sched = getDaySchedule(preferredDate);
    if (!sched) {
      fieldErrors.preferredDate = 'Choose a valid consultation date.';
    } else if (!sched.open) {
      fieldErrors.preferredDate = 'The studio is closed Sundays (emergency line only). Pick Monday–Saturday.';
    } else if (preferredTime) {
      const slot = sched.slots.find((s) => s.time === preferredTime);
      if (!slot || !slot.available || isSlotBooked(preferredDate, preferredTime)) {
        fieldErrors.preferredTime = 'That slot was just taken. Please pick another time.';
      }
    }
  }

  if (Object.keys(fieldErrors).length > 0) {
    return jsonResponse(res, 400, { error: 'Please check the highlighted fields.', fieldErrors });
  }

  const ref = generateRefCode();
  const booking = {
    ref,
    name,
    firstName: name.split(/\s+/)[0],
    email,
    phone,
    topic,
    visitMode,
    preferredDate: preferredDate || null,
    preferredTime: preferredTime || null,
    preferredTimeLabel: preferredTime ? formatTimeLabel(preferredTime) : null,
    planSummary: planSummary || null,
    provider: provider || 'First available dentist',
    insurance: insurance || null,
    anxietySupport,
    notes: notes || null,
    status: 'confirmed',
    createdAt: new Date().toISOString(),
  };

  await saveBooking(booking);
  const emailResult = await sendEmailIfConfigured(booking);
  const token = signBooking(booking);
  const calendarParams = new URLSearchParams({ token });

  return jsonResponse(res, 201, {
    ok: true,
    booking,
    token,
    calendarUrl: `/api/calendar?${calendarParams.toString()}`,
    storageMode: getStorageMode(),
    emailSent: emailResult.sent,
    message: `Thanks ${booking.firstName}. Request ${booking.ref} is confirmed — we will reply within 1 business day.`,
  });
}
