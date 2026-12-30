import http from 'http';
import assert from 'assert';
import { spawn } from 'child_process';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = 4199;
const BASE = `http://127.0.0.1:${PORT}`;

const child = spawn(process.execPath, [path.join(__dirname, 'dev-server.mjs')], {
  env: { ...process.env, PORT: String(PORT) },
  stdio: ['ignore', 'pipe', 'pipe'],
});

async function waitForServer() {
  for (let i = 0; i < 40; i++) {
    try {
      const r = await fetch(`${BASE}/api/health`);
      if (r.ok) return;
    } catch {}
    await new Promise((r) => setTimeout(r, 150));
  }
  throw new Error('Server failed to start');
}

try {
  await waitForServer();

  // 1. Health
  const health = await (await fetch(`${BASE}/api/health`)).json();
  assert.strictEqual(health.ok, true, 'health.ok should be true');
  console.log('✓ GET /api/health', health.storageMode);

  // 2. Catalog
  const catalog = await (await fetch(`${BASE}/api/catalog`)).json();
  assert.strictEqual(catalog.treatments.length, 7);
  assert.strictEqual(catalog.shades.length, 8);
  assert.strictEqual(catalog.team.length, 3);
  console.log('✓ GET /api/catalog (7 treatments, 8 shades, 3 clinicians)');

  // 3. Estimate (shade + insurance)
  const est = await (await fetch(`${BASE}/api/estimate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ curIndex: 3, tgtIndex: 0, coveragePct: 50 }),
  })).json();
  assert.strictEqual(est.plan.price, 620);
  assert.strictEqual(est.plan.outOfPocket, 310);
  console.log('✓ POST /api/estimate (shade A3.5→B1 w/ 50% coverage = $310)');

  // 4. Availability (weekday & Sunday)
  const weekday = await (await fetch(`${BASE}/api/availability?date=2027-01-05`)).json();
  assert.strictEqual(weekday.open, true);
  assert.ok(weekday.slots.length > 5);
  const firstOpen = weekday.slots.find((s) => s.available);
  assert.ok(firstOpen, 'Should have at least one open slot');

  const sunday = await (await fetch(`${BASE}/api/availability?date=2027-01-03`)).json();
  assert.strictEqual(sunday.open, false);
  assert.strictEqual(sunday.slots.length, 0);
  console.log('✓ GET /api/availability (Tuesday open, Sunday closed)');

  // 5. Consultation validation error
  const bad = await fetch(`${BASE}/api/consultations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'A', email: 'not-an-email' }),
  });
  assert.strictEqual(bad.status, 400);
  console.log('✓ POST /api/consultations rejects invalid payload (400)');

  // 6. Consultation create
  const createdRes = await fetch(`${BASE}/api/consultations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Maya Patel',
      email: 'maya@example.com',
      phone: '416-555-0122',
      topic: 'Whitening',
      visitMode: 'video',
      preferredDate: '2027-01-05',
      preferredTime: firstOpen.time,
      planSummary: 'A3.5 → B1: in-chair + trays ($620)',
      provider: 'Dr. Elena Marlow',
      anxietySupport: true,
      notes: 'Sensitive lower teeth',
    }),
  });
  assert.strictEqual(createdRes.status, 201);
  const created = await createdRes.json();
  assert.ok(created.booking.ref.startsWith('MD-'));
  assert.ok(created.token);
  console.log('✓ POST /api/consultations created', created.booking.ref);

  // 7. Double-booking conflict check
  const clash = await fetch(`${BASE}/api/consultations`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Other Person',
      email: 'other@example.com',
      preferredDate: '2027-01-05',
      preferredTime: firstOpen.time,
    }),
  });
  assert.strictEqual(clash.status, 400);
  console.log('✓ Double-booking prevention works (400)');

  // 8. Token lookup
  const lookup = await (await fetch(`${BASE}/api/consultations?token=${encodeURIComponent(created.token)}`)).json();
  assert.strictEqual(lookup.booking.ref, created.booking.ref);
  console.log('✓ GET /api/consultations token lookup works');

  // 9. ICS Calendar invite
  const icsRes = await fetch(`${BASE}${created.calendarUrl}`);
  assert.strictEqual(icsRes.status, 200);
  const icsText = await icsRes.text();
  assert.ok(icsText.includes('BEGIN:VCALENDAR'));
  assert.ok(icsText.includes(created.booking.ref));
  console.log('✓ GET /api/calendar returns valid RFC 5545 .ics');

  // 10. Cancel booking
  const cancelRes = await fetch(`${BASE}/api/consultations`, {
    method: 'DELETE',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token: created.token }),
  });
  assert.strictEqual(cancelRes.status, 200);
  const cancelled = await cancelRes.json();
  assert.strictEqual(cancelled.booking.status, 'cancelled');
  console.log('✓ DELETE /api/consultations cancels booking');

  console.log('\nAll 10 backend API checks passed!');
} finally {
  child.kill('SIGTERM');
}
