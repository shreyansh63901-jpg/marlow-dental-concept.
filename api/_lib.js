import crypto from 'crypto';

export const CLINIC_INFO = {
  name: 'Marlow Dental',
  tagline: 'Queen West, Toronto',
  address: 'Suite 204, 812 Queen Street West, Toronto, ON M6J 1G1',
  transit: 'One block east of the 501 Queen streetcar stop at Claremont St.',
  phone: '(416) 555-0194',
  email: 'hello@marlowdental-concept.example',
  timezone: 'America/Toronto',
  hours: [
    { days: 'Monday to Thursday', short: 'Mon–Thu', open: '08:00', close: '18:00', label: '8:00 am – 6:00 pm', dow: [1, 2, 3, 4] },
    { days: 'Friday', short: 'Fri', open: '08:00', close: '15:00', label: '8:00 am – 3:00 pm', dow: [5] },
    { days: 'Saturday', short: 'Sat', open: '09:00', close: '13:00', label: '9:00 am – 1:00 pm', dow: [6] },
    { days: 'Sunday', short: 'Sun', open: null, close: null, label: 'Emergency line only', dow: [0] },
  ],
};

export const SHADES = [
  { code: 'B1', hex: '#F6EFDC', edge: '#E6DAC0', label: 'Brightest natural', warmth: 0 },
  { code: 'A1', hex: '#F0E3C4', edge: '#DFCEA8', label: 'Classic light', warmth: 1 },
  { code: 'B2', hex: '#EADAB4', edge: '#D8C497', label: 'Soft ivory', warmth: 2 },
  { code: 'D2', hex: '#E3D0A8', edge: '#D0B98B', label: 'Neutral warm', warmth: 3 },
  { code: 'A2', hex: '#DDC79A', edge: '#C9AF7C', label: 'Natural warm', warmth: 4 },
  { code: 'C1', hex: '#D6BD8E', edge: '#C0A46F', label: 'Light amber', warmth: 5 },
  { code: 'A3', hex: '#CEB080', edge: '#B69561', label: 'Medium golden', warmth: 6 },
  { code: 'A3.5', hex: '#C4A26F', edge: '#AA8651', label: 'Deep warm', warmth: 7 },
];

export const STARTING_STATES = [
  { id: 0, label: 'Already light', shadeIndex: 1, summary: 'Minimal surface staining' },
  { id: 1, label: 'A little dull', shadeIndex: 3, summary: 'Everyday coffee or tea tint' },
  { id: 2, label: 'Yellowish', shadeIndex: 5, summary: 'Moderate enamel yellowing' },
  { id: 3, label: 'Stained', shadeIndex: 7, summary: 'Deep staining built up over years' },
];

export const TREATMENTS = [
  {
    id: 'checkup',
    name: 'Checkup and clean',
    consultOption: 'Checkup and clean',
    category: 'preventive',
    categoryLabel: 'Preventive',
    priceFrom: 165,
    duration: '45 min',
    visits: '1 visit',
    insuranceTypical: 0.8,
    image: '/images/exam.jpg',
    alt: 'Dentist examining a patient under an exam light',
    shortDesc: 'Exam, scale and polish, plus X-rays if due. You leave with a written plan.',
    includes: [
      'Full oral exam & gum-health charting',
      'Ultrasonic scaling and gentle polish',
      'Low-dose digital X-rays (only if due)',
      'Written, itemized care plan before any future work',
    ],
    badge: 'Most booked',
  },
  {
    id: 'whitening',
    name: 'Whitening',
    consultOption: 'Whitening',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic',
    priceFrom: 290,
    duration: '10 days or 75 min',
    visits: '1–3 visits',
    insuranceTypical: 0.0,
    image: '/images/smile.jpg',
    alt: 'Close-up of a bright, even smile',
    shortDesc: 'Take-home trays from $290, in-chair from $420, or both from $620. Sensitivity is checked first.',
    includes: [
      'Enamel thickness & sensitivity screening',
      'Custom shade mapping (B1–A3.5 guide)',
      'Desensitizing mineral gel included',
      'Shade check and maintenance guide',
    ],
    badge: 'Interactive planner',
  },
  {
    id: 'invisalign',
    name: 'Invisalign',
    consultOption: 'Straighter teeth',
    category: 'cosmetic',
    categoryLabel: 'Cosmetic',
    priceFrom: 4200,
    duration: '6–18 months',
    visits: 'Check-ins every 6–8 wks',
    insuranceTypical: 0.5,
    image: '/images/aligner.jpg',
    alt: 'Patient fitting a clear aligner over their teeth',
    shortDesc: '3D scan and a preview of your finished smile on the first visit. Payment plans from $180/mo.',
    includes: [
      'iTero 3D scan & digital smile preview',
      'Custom clear aligner sets & refinements',
      'Direct ortho progress reviews with Dr. Osei',
      'Complimentary Vivera retainers after completion',
    ],
    badge: '0% plans',
  },
  {
    id: 'crowns',
    name: 'Fillings and crowns',
    consultOption: 'Fillings or crowns',
    category: 'restorative',
    categoryLabel: 'Restorative',
    priceFrom: 210,
    duration: '45–90 min',
    visits: '1 visit',
    insuranceTypical: 0.8,
    image: '/images/crown.jpg',
    alt: 'Dentist checking a patient teeth with a mirror',
    shortDesc: 'Tooth-coloured ceramic and composite materials. Most crowns are milled in-house in one visit.',
    includes: [
      'Shade-matched composite or porcelain ceramic',
      'Same-day digital impression (no messy putty)',
      'Bite calibration for natural feel',
      '5-year studio craftsmanship guarantee',
    ],
  },
  {
    id: 'root-canal',
    name: 'Root canal',
    consultOption: 'Pain or emergency',
    category: 'restorative',
    categoryLabel: 'Restorative',
    priceFrom: 890,
    duration: '75–90 min',
    visits: '1–2 visits',
    insuranceTypical: 0.8,
    image: '/images/root.jpg',
    alt: 'Dentist holding a cross-section model of a tooth',
    shortDesc: 'Topical numbing gel first, then local anaesthetic. Most patients say it felt like a long filling.',
    includes: [
      'CBCT-guided precision canal mapping',
      'Two-stage gentle numbing protocol',
      'Microscope-assisted cleaning and seal',
      'Same-week follow-up check included',
    ],
  },
  {
    id: 'kids',
    name: "Kids' dentistry",
    consultOption: "Kids' visit",
    category: 'kids',
    categoryLabel: 'Kids & Urgent',
    priceFrom: 95,
    duration: '30 min',
    visits: '1 visit',
    insuranceTypical: 0.8,
    image: '/images/boy.jpg',
    alt: 'Teenager smiling with thumbs up in dental chair',
    shortDesc: 'Short, calm visits from age 2, with sealants and fluoride. Kids get to hold the mirror.',
    includes: [
      'Tell-show-do gentle introduction',
      'Gentle polish & cavity risk check',
      'Preventive fissure sealants if needed',
      'Parent coaching without guilt or lectures',
    ],
  },
  {
    id: 'emergency',
    name: 'Emergency visit',
    consultOption: 'Pain or emergency',
    category: 'kids',
    categoryLabel: 'Kids & Urgent',
    priceFrom: 120,
    duration: '30–60 min',
    visits: 'Same-day',
    insuranceTypical: 0.8,
    image: '/images/emerg.jpg',
    alt: 'Man holding his jaw in tooth pain',
    shortDesc: 'Toothache, chipped tooth or lost filling. Call before 3 pm for a same-day slot.',
    includes: [
      'Rapid pain relief assessment & X-ray',
      'Clear cost breakdown before treatment',
      'Temporary or definitive repair on the spot',
      'Direct phone check-in the next morning',
    ],
    badge: 'Same-day',
  },
];

export const TEAM = [
  {
    id: 'elena-marlow',
    name: 'Dr. Elena Marlow',
    role: 'Founder, general and cosmetic dentistry',
    bio: 'Trained at the University of Toronto, 14 years in practice. She built the studio around one rule: no patient gets rushed, and every plan is drawn clearly before any instrument touches a tooth.',
    credentials: 'DDS, University of Toronto',
    languages: 'English, French',
    nextOpening: 'Thu · 10:30 am',
    image: '/images/doc.jpg',
    tags: ['Whitening', 'Crowns & veneers', 'Anxious patients'],
    consultTopic: 'Whitening',
  },
  {
    id: 'daniel-osei',
    name: 'Dr. Daniel Osei',
    role: 'Orthodontics and Invisalign',
    bio: 'More than 600 completed Invisalign cases across Toronto. He opens every consult with a live 3D simulation of your finished bite and timeline before you decide a thing.',
    credentials: 'DDS, MSc Orthodontics, Western',
    languages: 'English, Twi',
    nextOpening: 'Fri · 1:15 pm',
    image: '/images/dr-daniel-osei.jpg',
    tags: ['Invisalign', 'Braces', 'Bite correction'],
    consultTopic: 'Straighter teeth',
  },
  {
    id: 'nina-kaur',
    name: 'Nina Kaur, RDH',
    role: 'Lead dental hygienist',
    bio: 'Runs preventive cleaning, periodontal care, and first kids’ visits. Known across Queen West for ultrasonic cleans that patients genuinely say didn’t hurt once.',
    credentials: 'RDH, George Brown College',
    languages: 'English, Punjabi, Hindi',
    nextOpening: 'Wed · 9:00 am',
    image: '/images/nina-kaur.jpg',
    tags: ['Deep cleans', 'Gum care', 'Kids'],
    consultTopic: 'Checkup and clean',
  },
];

export const REVIEWS = [
  {
    id: 'r1',
    name: 'Priya S.',
    context: 'First visit in six years',
    treatment: 'Checkup',
    rating: 5,
    date: '2 weeks ago',
    featured: true,
    quote: 'I had not seen a dentist in six years. Nobody judged me, and the quote matched the final bill to the exact dollar.',
  },
  {
    id: 'r2',
    name: 'Marcus T.',
    context: 'Morning checkup',
    treatment: 'Checkup',
    rating: 5,
    date: '3 weeks ago',
    quote: 'In at 9:00, in the chair at 9:04. That never happens at any clinic I have been to downtown.',
  },
  {
    id: 'r3',
    name: 'Aisha R.',
    context: 'Invisalign patient',
    treatment: 'Invisalign',
    rating: 5,
    date: '1 month ago',
    quote: 'Dr. Osei showed me my straight teeth on screen before I paid anything. I felt genuinely informed and signed up that day.',
  },
  {
    id: 'r4',
    name: 'Jordan L.',
    context: 'Parent of a 6-year-old',
    treatment: 'Kids',
    rating: 5,
    date: '1 month ago',
    quote: 'My son usually cries the whole drive to the dentist. Nina let him hold the mirror and he actually asked when we could come back.',
  },
  {
    id: 'r5',
    name: 'Tom W.',
    context: 'Same-day emergency',
    treatment: 'Emergency',
    rating: 5,
    date: '6 weeks ago',
    quote: 'Cracked a tooth Friday at noon. They saw me that afternoon to stabilize it and fitted the crown Monday morning.',
  },
  {
    id: 'r6',
    name: 'Claire B.',
    context: 'In-chair whitening',
    treatment: 'Whitening',
    rating: 5,
    date: '2 months ago',
    quote: 'The shade guide planner on the site gave me $420 and that is literally what I paid. Zero zings of sensitivity afterwards.',
  },
];

export function computeShadePlan(curIndex, tgtIndex, coveragePct = 0) {
  const safeCur = Math.min(STARTING_STATES.length - 1, Math.max(0, Number(curIndex) || 0));
  const safeTgt = Math.min(SHADES.length - 1, Math.max(0, Number(tgtIndex) || 0));
  const fromIdx = STARTING_STATES[safeCur].shadeIndex;
  const gap = fromIdx - safeTgt;
  const fromShade = SHADES[fromIdx];
  const targetShade = SHADES[safeTgt];

  let title, description, price, duration, visits, treatmentId, tier;
  if (gap <= 0) {
    title = `You are already at ${targetShade.code}`;
    description = 'A gentle checkup, scale and polish keeps your natural shade luminous.';
    price = 165;
    duration = '45 min';
    visits = '1 visit';
    treatmentId = 'checkup';
    tier = 'Maintenance';
  } else if (gap <= 2) {
    title = `${fromShade.code} → ${targetShade.code}: take-home trays`;
    description = 'Custom-fitted trays worn 30 min a day for ~10 days. Two short studio visits.';
    price = 290;
    duration = '~10 days';
    visits = '2 short visits';
    treatmentId = 'whitening';
    tier = 'Take-home';
  } else if (gap <= 4) {
    title = `${fromShade.code} → ${targetShade.code}: in-chair whitening`;
    description = 'One calm 75-minute session with sensitivity gel, plus a touch-up kit for home.';
    price = 420;
    duration = '75 min';
    visits = '1 visit';
    treatmentId = 'whitening';
    tier = 'In-chair';
  } else {
    title = `${fromShade.code} → ${targetShade.code}: in-chair + trays`;
    description = 'A bigger lift, so we combine both methods safely with a sensitivity check first.';
    price = 620;
    duration = '2–3 weeks';
    visits = '2–3 visits';
    treatmentId = 'whitening';
    tier = 'Combined';
  }

  const pct = Math.min(100, Math.max(0, Number(coveragePct) || 0)) / 100;
  // Cosmetic whitening typically isn't covered unless patient explicitly models benefits
  const effectivePct = treatmentId === 'checkup' ? pct : pct;
  const coveredAmount = Math.round(price * effectivePct);
  const outOfPocket = Math.max(0, price - coveredAmount);
  const monthly6 = outOfPocket >= 300 ? Math.ceil(outOfPocket / 6) : null;
  const monthly12 = outOfPocket >= 500 ? Math.ceil(outOfPocket / 12) : null;

  return {
    fromIndex: fromIdx,
    fromCode: fromShade.code,
    fromHex: fromShade.hex,
    targetIndex: safeTgt,
    targetCode: targetShade.code,
    targetHex: targetShade.hex,
    gap: Math.max(0, gap),
    tier,
    treatmentId,
    consultTopic: treatmentId === 'checkup' ? 'Checkup and clean' : 'Whitening',
    title,
    description,
    price,
    priceLabel: gap <= 0 ? `from $${price}` : `$${price}`,
    duration,
    visits,
    coveragePct: Math.round(effectivePct * 100),
    coveredAmount,
    outOfPocket,
    monthly6,
    monthly12,
  };
}

export function getDaySchedule(dateStr) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(dateStr || ''));
  if (!match) return null;
  const [, y, m, d] = match;
  const dt = new Date(Date.UTC(Number(y), Number(m) - 1, Number(d), 12, 0, 0));
  if (Number.isNaN(dt.getTime())) return null;
  const dow = dt.getUTCDay();
  const rule = CLINIC_INFO.hours.find((h) => h.dow.includes(dow));
  if (!rule || !rule.open) {
    return { date: dateStr, open: false, label: 'Sunday — Emergency line only', slots: [] };
  }
  const [oh, om] = rule.open.split(':').map(Number);
  const [ch, cm] = rule.close.split(':').map(Number);
  const startMin = oh * 60 + om;
  const endMin = ch * 60 + cm - 30; // last 15-min consult starts 30 min before close

  // Deterministic pseudo-busy slots seeded by date so schedule feels authentic
  const hash = crypto.createHash('sha256').update(`marlow:${dateStr}`).digest();
  const slots = [];
  let idx = 0;
  for (let min = startMin; min <= endMin; min += 45) {
    const h = Math.floor(min / 60);
    const mm = min % 60;
    const value = `${String(h).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
    const ampm = h >= 12 ? 'pm' : 'am';
    const h12 = h % 12 === 0 ? 12 : h % 12;
    const label = `${h12}:${String(mm).padStart(2, '0')} ${ampm}`;
    const busy = hash[idx % hash.length] < 72; // ~28% busy realistically
    slots.push({ time: value, label, available: !busy });
    idx++;
  }
  return { date: dateStr, open: true, label: rule.label, dayName: rule.short, slots };
}

// HMAC-signed booking tokens so lookups work statelessly across serverless instances
const TOKEN_SECRET = process.env.BOOKING_SECRET || 'marlow-dental-concept-demo-secret-v2';

export function signBooking(payload) {
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifyBookingToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    return JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
  } catch {
    return null;
  }
}

export function generateRefCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(6);
  let code = 'MD-';
  for (let i = 0; i < 6; i++) code += chars[bytes[i] % chars.length];
  return code;
}

export function jsonResponse(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

export function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 64 * 1024) {
        reject(new Error('Request payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

// Pluggable storage layer: Upstash Redis -> Supabase -> ephemeral in-memory Map
const memBookings = new Map();
const memCancelled = new Set();
const rateLimitMap = new Map();

export function getStorageMode() {
  if (process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN) return 'upstash-redis';
  if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) return 'supabase';
  return 'stateless-demo';
}

export function checkRateLimit(ip, limit = 12, windowMs = 60_000) {
  const now = Date.now();
  const key = ip || 'unknown';
  const entry = rateLimitMap.get(key) || [];
  const fresh = entry.filter((t) => now - t < windowMs);
  if (fresh.length >= limit) {
    rateLimitMap.set(key, fresh);
    return false;
  }
  fresh.push(now);
  rateLimitMap.set(key, fresh);
  return true;
}

export async function saveBooking(booking) {
  memBookings.set(booking.ref, booking);
  const mode = getStorageMode();
  if (mode === 'upstash-redis') {
    const url = process.env.UPSTASH_REDIS_REST_URL;
    const token = process.env.UPSTASH_REDIS_REST_TOKEN;
    try {
      await fetch(`${url}/set/marlow:booking:${booking.ref}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(booking),
      });
    } catch (err) {
      console.error('Upstash save failed:', err);
    }
  } else if (mode === 'supabase') {
    try {
      await fetch(`${process.env.SUPABASE_URL}/rest/v1/consultations`, {
        method: 'POST',
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify({
          ref: booking.ref,
          full_name: booking.name,
          email: booking.email,
          phone: booking.phone || null,
          topic: booking.topic,
          visit_mode: booking.visitMode,
          preferred_date: booking.preferredDate || null,
          preferred_time: booking.preferredTime || null,
          plan_summary: booking.planSummary || null,
          provider: booking.provider || null,
          anxiety_support: booking.anxietySupport,
          notes: booking.notes || null,
          status: booking.status,
          created_at: booking.createdAt,
        }),
      });
    } catch (err) {
      console.error('Supabase save failed:', err);
    }
  }
  return booking;
}

export async function getBooking(ref) {
  if (!ref) return null;
  const cleanRef = String(ref).trim().toUpperCase();
  const mode = getStorageMode();
  if (mode === 'upstash-redis') {
    try {
      const r = await fetch(`${process.env.UPSTASH_REDIS_REST_URL}/get/marlow:booking:${cleanRef}`, {
        headers: { Authorization: `Bearer ${process.env.UPSTASH_REDIS_REST_TOKEN}` },
      });
      const json = await r.json();
      if (json && json.result) return typeof json.result === 'string' ? JSON.parse(json.result) : json.result;
    } catch (err) {
      console.error('Upstash get failed:', err);
    }
  }
  return memBookings.get(cleanRef) || null;
}

export async function markBookingCancelled(ref) {
  const cleanRef = String(ref || '').trim().toUpperCase();
  memCancelled.add(cleanRef);
  const existing = memBookings.get(cleanRef);
  if (existing) {
    existing.status = 'cancelled';
    existing.cancelledAt = new Date().toISOString();
    await saveBooking(existing);
  }
  return existing || { ref: cleanRef, status: 'cancelled' };
}

export function isSlotBooked(dateStr, timeStr) {
  for (const b of memBookings.values()) {
    if (b.status !== 'cancelled' && b.preferredDate === dateStr && b.preferredTime === timeStr) return true;
  }
  return false;
}

export async function sendEmailIfConfigured(booking) {
  if (!process.env.RESEND_API_KEY) return { sent: false, reason: 'RESEND_API_KEY not configured' };
  const from = process.env.RESEND_FROM || 'Marlow Dental <onboarding@resend.dev>';
  try {
    const resp = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [booking.email],
        subject: `Consultation confirmed — ${booking.ref} | Marlow Dental`,
        html: `
          <div style="font-family:system-ui,sans-serif;color:#10262B;max-width:520px;margin:0 auto;padding:24px;">
            <h2 style="margin:0 0 8px;">Your free consult is confirmed</h2>
            <p style="color:#4D6469;margin:0 0 20px;">Reference <strong>${booking.ref}</strong></p>
            <p>Hi ${booking.name.split(' ')[0]}, we received your request for <strong>${booking.topic}</strong>.</p>
            ${booking.preferredDate ? `<p><strong>Requested slot:</strong> ${booking.preferredDate} at ${booking.preferredTime || 'First available'} (${booking.visitMode})</p>` : ''}
            ${booking.planSummary ? `<p><strong>Your plan:</strong> ${booking.planSummary}</p>` : ''}
            <p style="margin-top:24px;color:#4D6469;font-size:13px;">Marlow Dental · Suite 204, 812 Queen Street West, Toronto (Concept demo)</p>
          </div>
        `,
      }),
    });
    return { sent: resp.ok, status: resp.status };
  } catch (err) {
    console.error('Resend email error:', err);
    return { sent: false, reason: 'Email delivery failed' };
  }
}

export function escapeIcs(str) {
  return String(str || '')
    .replace(/\\/g, '\\\\')
    .replace(/\n/g, '\\n')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;');
}

export function sanitizeText(str, maxLen = 400) {
  return String(str || '').replace(/[<>]/g, '').trim().slice(0, maxLen);
}
