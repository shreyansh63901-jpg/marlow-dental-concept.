import { CLINIC_INFO, getStorageMode, jsonResponse } from './_lib.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return jsonResponse(res, 405, { error: 'Method not allowed' });
  }
  const nowToronto = new Intl.DateTimeFormat('en-CA', {
    timeZone: CLINIC_INFO.timezone,
    weekday: 'short',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  }).format(new Date());

  return jsonResponse(res, 200, {
    ok: true,
    service: 'marlow-dental-api',
    version: '2.0.0',
    storageMode: getStorageMode(),
    emailEnabled: Boolean(process.env.RESEND_API_KEY),
    timezone: CLINIC_INFO.timezone,
    serverTimeToronto: nowToronto,
  });
}
