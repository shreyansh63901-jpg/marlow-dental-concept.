import { getDaySchedule, isSlotBooked, jsonResponse } from './_lib.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return jsonResponse(res, 405, { error: 'Method not allowed' });
  }
  const url = new URL(req.url, 'http://localhost');
  let date = url.searchParams.get('date');

  if (!date) {
    // Default to tomorrow in Toronto timezone
    const tomorrow = new Date(Date.now() + 24 * 60 * 60 * 1000);
    date = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Toronto',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(tomorrow);
  }

  const schedule = getDaySchedule(date);
  if (!schedule) {
    return jsonResponse(res, 400, { error: 'Invalid date format. Use YYYY-MM-DD.' });
  }

  const slots = schedule.slots.map((slot) => ({
    ...slot,
    available: slot.available && !isSlotBooked(date, slot.time),
  }));

  const availableCount = slots.filter((s) => s.available).length;
  return jsonResponse(res, 200, {
    ...schedule,
    slots,
    availableCount,
    nextAvailable: slots.find((s) => s.available)?.label || null,
  });
}
