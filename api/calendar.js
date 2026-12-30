import { CLINIC_INFO, escapeIcs, getBooking, verifyBookingToken } from './_lib.js';

function toIcsUtc(dateStr, timeStr) {
  // Build approximate UTC timestamp for Toronto EDT/EST cleanly using local-offset helper
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ''));
  const t = /^(\d{2}):(\d{2})$/.exec(String(timeStr || '09:00'));
  if (!m || !t) {
    const d = new Date(Date.now() + 24 * 60 * 60 * 1000);
    d.setUTCHours(14, 0, 0, 0);
    return d;
  }
  // Treat entered wall time as floating Toronto time (converted simply with +4h/-5h EST fallback)
  const y = Number(m[1]), mo = Number(m[2]) - 1, da = Number(m[3]);
  const hh = Number(t[1]), mm = Number(t[2]);
  return new Date(Date.UTC(y, mo, da, hh + 5, mm, 0));
}

function fmtIcsStamp(dt) {
  return dt.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.statusCode = 405;
    return res.end('Method not allowed');
  }
  const url = new URL(req.url, 'http://localhost');
  const token = url.searchParams.get('token');
  let booking = token ? verifyBookingToken(token) : null;
  if (!booking && url.searchParams.get('ref')) {
    booking = await getBooking(url.searchParams.get('ref'));
  }

  const ref = booking?.ref || 'MD-CONSULT';
  const topic = booking?.topic || 'Free 15-minute dental consultation';
  const mode = booking?.visitMode || 'video';
  const start = toIcsUtc(booking?.preferredDate, booking?.preferredTime || '10:00');
  const end = new Date(start.getTime() + 15 * 60 * 1000);
  const now = new Date();

  const descLines = [
    `Reference: ${ref}`,
    `Treatment focus: ${topic}`,
    `Format: ${mode === 'in-clinic' ? 'In-clinic at Queen West' : mode === 'phone' ? 'Phone call' : 'Video call'}`,
    booking?.provider ? `Clinician: ${booking.provider}` : '',
    booking?.planSummary ? `Plan: ${booking.planSummary}` : '',
    booking?.anxietySupport ? 'Note: Gentle, unhurried pace requested.' : '',
    '',
    'Marlow Dental (Concept Demo)',
    CLINIC_INFO.address,
    CLINIC_INFO.phone,
  ].filter(Boolean);

  const location = mode === 'in-clinic' ? CLINIC_INFO.address : mode === 'phone' ? 'Phone consultation (clinic calls you)' : 'Video link sent by email';

  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Marlow Dental Concept//Consultation//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${ref}@marlowdental-concept.example`,
    `DTSTAMP:${fmtIcsStamp(now)}`,
    `DTSTART:${fmtIcsStamp(start)}`,
    `DTEND:${fmtIcsStamp(end)}`,
    `SUMMARY:${escapeIcs(`Marlow Dental — Free Consult (${ref})`)}`,
    `LOCATION:${escapeIcs(location)}`,
    `DESCRIPTION:${escapeIcs(descLines.join('\n'))}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/calendar; charset=utf-8');
  res.setHeader('Content-Disposition', `attachment; filename="marlow-dental-${ref.toLowerCase()}.ics"`);
  res.end(ics);
}
