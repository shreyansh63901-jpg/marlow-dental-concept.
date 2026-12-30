// Marlow Dental v2 — Frontend App & API Client

const STORAGE_BOOKINGS_KEY = 'marlow_dental_bookings_v2';
const STORAGE_REVIEWS_KEY = 'marlow_dental_custom_reviews_v2';
const STORAGE_THEME_KEY = 'marlow_dental_theme_v2';

// Fallback catalog ensures instant zero-flash render even before /api/catalog responds
const FALLBACK = {
  shades: [
    { code: 'B1', hex: '#F6EFDC', edge: '#E6DAC0', label: 'Brightest natural' },
    { code: 'A1', hex: '#F0E3C4', edge: '#DFCEA8', label: 'Classic light' },
    { code: 'B2', hex: '#EADAB4', edge: '#D8C497', label: 'Soft ivory' },
    { code: 'D2', hex: '#E3D0A8', edge: '#D0B98B', label: 'Neutral warm' },
    { code: 'A2', hex: '#DDC79A', edge: '#C9AF7C', label: 'Natural warm' },
    { code: 'C1', hex: '#D6BD8E', edge: '#C0A46F', label: 'Light amber' },
    { code: 'A3', hex: '#CEB080', edge: '#B69561', label: 'Medium golden' },
    { code: 'A3.5', hex: '#C4A26F', edge: '#AA8651', label: 'Deep warm' },
  ],
  startingStates: [
    { id: 0, label: 'Already light', shadeIndex: 1, summary: 'Minimal surface staining' },
    { id: 1, label: 'A little dull', shadeIndex: 3, summary: 'Everyday coffee or tea tint' },
    { id: 2, label: 'Yellowish', shadeIndex: 5, summary: 'Moderate enamel yellowing' },
    { id: 3, label: 'Stained', shadeIndex: 7, summary: 'Deep staining built up over years' },
  ],
  treatments: [
    {
      id: 'checkup', name: 'Checkup and clean', consultOption: 'Checkup and clean',
      category: 'preventive', categoryLabel: 'Preventive', priceFrom: 165,
      duration: '45 min', visits: '1 visit', insuranceTypical: 0.8,
      image: '/images/exam.jpg', alt: 'Dentist examining a patient under an exam light',
      shortDesc: 'Exam, scale and polish, plus X-rays if due. You leave with a written plan.',
      includes: ['Full oral exam & gum-health charting', 'Ultrasonic scaling and gentle polish', 'Low-dose digital X-rays (only if due)', 'Written, itemized care plan before future work'],
      badge: 'Most booked',
    },
    {
      id: 'whitening', name: 'Whitening', consultOption: 'Whitening',
      category: 'cosmetic', categoryLabel: 'Cosmetic', priceFrom: 290,
      duration: '10 days or 75 min', visits: '1–3 visits', insuranceTypical: 0,
      image: '/images/smile.jpg', alt: 'Close-up of a bright, even smile',
      shortDesc: 'Take-home trays from $290, in-chair from $420, or both from $620. Sensitivity is checked first.',
      includes: ['Enamel thickness & sensitivity screening', 'Custom shade mapping (B1–A3.5 guide)', 'Desensitizing mineral gel included', 'Shade check and maintenance guide'],
      badge: 'Interactive planner',
    },
    {
      id: 'invisalign', name: 'Invisalign', consultOption: 'Straighter teeth',
      category: 'cosmetic', categoryLabel: 'Cosmetic', priceFrom: 4200,
      duration: '6–18 months', visits: 'Check-ins every 6–8 wks', insuranceTypical: 0.5,
      image: '/images/aligner.jpg', alt: 'Patient fitting a clear aligner over their teeth',
      shortDesc: '3D scan and a preview of your finished smile on the first visit. Payment plans from $180/mo.',
      includes: ['iTero 3D scan & digital smile preview', 'Custom clear aligner sets & refinements', 'Direct ortho progress reviews with Dr. Osei', 'Complimentary Vivera retainers after completion'],
      badge: '0% plans',
    },
    {
      id: 'crowns', name: 'Fillings and crowns', consultOption: 'Fillings or crowns',
      category: 'restorative', categoryLabel: 'Restorative', priceFrom: 210,
      duration: '45–90 min', visits: '1 visit', insuranceTypical: 0.8,
      image: '/images/crown.jpg', alt: 'Dentist checking a patient teeth with a mirror',
      shortDesc: 'Tooth-coloured ceramic and composite materials. Most crowns are milled in-house in one visit.',
      includes: ['Shade-matched composite or porcelain ceramic', 'Same-day digital impression (no messy putty)', 'Bite calibration for natural feel', '5-year studio craftsmanship guarantee'],
    },
    {
      id: 'root-canal', name: 'Root canal', consultOption: 'Pain or emergency',
      category: 'restorative', categoryLabel: 'Restorative', priceFrom: 890,
      duration: '75–90 min', visits: '1–2 visits', insuranceTypical: 0.8,
      image: '/images/root.jpg', alt: 'Dentist holding a cross-section model of a tooth',
      shortDesc: 'Topical numbing gel first, then local anaesthetic. Most patients say it felt like a long filling.',
      includes: ['CBCT-guided precision canal mapping', 'Two-stage gentle numbing protocol', 'Microscope-assisted cleaning and seal', 'Same-week follow-up check included'],
    },
    {
      id: 'kids', name: "Kids' dentistry", consultOption: "Kids' visit",
      category: 'kids', categoryLabel: 'Kids & Urgent', priceFrom: 95,
      duration: '30 min', visits: '1 visit', insuranceTypical: 0.8,
      image: '/images/boy.jpg', alt: 'Teenager smiling with thumbs up in dental chair',
      shortDesc: 'Short, calm visits from age 2, with sealants and fluoride. Kids get to hold the mirror.',
      includes: ['Tell-show-do gentle introduction', 'Gentle polish & cavity risk check', 'Preventive fissure sealants if needed', 'Parent coaching without guilt or lectures'],
    },
    {
      id: 'emergency', name: 'Emergency visit', consultOption: 'Pain or emergency',
      category: 'kids', categoryLabel: 'Kids & Urgent', priceFrom: 120,
      duration: '30–60 min', visits: 'Same-day', insuranceTypical: 0.8,
      image: '/images/emerg.jpg', alt: 'Man holding his jaw in tooth pain',
      shortDesc: 'Toothache, chipped tooth or lost filling. Call before 3 pm for a same-day slot.',
      includes: ['Rapid pain relief assessment & X-ray', 'Clear cost breakdown before treatment', 'Temporary or definitive repair on the spot', 'Direct phone check-in the next morning'],
      badge: 'Same-day',
    },
  ],
  team: [
    {
      id: 'elena-marlow', name: 'Dr. Elena Marlow', role: 'Founder, general and cosmetic dentistry',
      bio: 'Trained at the University of Toronto, 14 years in practice. She built the studio around one rule: no patient gets rushed, and every plan is drawn clearly before any instrument touches a tooth.',
      credentials: 'DDS, University of Toronto', languages: 'English, French',
      nextOpening: 'Thu · 10:30 am', image: '/images/doc.jpg',
      tags: ['Whitening', 'Crowns & veneers', 'Anxious patients'], consultTopic: 'Whitening',
    },
    {
      id: 'daniel-osei', name: 'Dr. Daniel Osei', role: 'Orthodontics and Invisalign',
      bio: 'More than 600 completed Invisalign cases across Toronto. He opens every consult with a live 3D simulation of your finished bite and timeline before you decide a thing.',
      credentials: 'DDS, MSc Orthodontics, Western', languages: 'English, Twi',
      nextOpening: 'Fri · 1:15 pm', image: '/images/dr-daniel-osei.jpg',
      tags: ['Invisalign', 'Braces', 'Bite correction'], consultTopic: 'Straighter teeth',
    },
    {
      id: 'nina-kaur', name: 'Nina Kaur, RDH', role: 'Lead dental hygienist',
      bio: 'Runs preventive cleaning, periodontal care, and first kids’ visits. Known across Queen West for ultrasonic cleans that patients genuinely say didn’t hurt once.',
      credentials: 'RDH, George Brown College', languages: 'English, Punjabi, Hindi',
      nextOpening: 'Wed · 9:00 am', image: '/images/nina-kaur.jpg',
      tags: ['Deep cleans', 'Gum care', 'Kids'], consultTopic: 'Checkup and clean',
    },
  ],
  reviews: [
    { id: 'r1', name: 'Priya S.', context: 'First visit in six years', treatment: 'Checkup', rating: 5, date: '2 weeks ago', quote: 'I had not seen a dentist in six years. Nobody judged me, and the quote matched the final bill to the exact dollar.' },
    { id: 'r2', name: 'Marcus T.', context: 'Morning checkup', treatment: 'Checkup', rating: 5, date: '3 weeks ago', quote: 'In at 9:00, in the chair at 9:04. That never happens at any clinic I have been to downtown.' },
    { id: 'r3', name: 'Aisha R.', context: 'Invisalign patient', treatment: 'Invisalign', rating: 5, date: '1 month ago', quote: 'Dr. Osei showed me my straight teeth on screen before I paid anything. I felt genuinely informed and signed up that day.' },
    { id: 'r4', name: 'Jordan L.', context: 'Parent of a 6-year-old', treatment: 'Kids', rating: 5, date: '1 month ago', quote: 'My son usually cries the whole drive to the dentist. Nina let him hold the mirror and he actually asked when we could come back.' },
    { id: 'r5', name: 'Tom W.', context: 'Same-day emergency', treatment: 'Emergency', rating: 5, date: '6 weeks ago', quote: 'Cracked a tooth Friday at noon. They saw me that afternoon to stabilize it and fitted the crown Monday morning.' },
    { id: 'r6', name: 'Claire B.', context: 'In-chair whitening', treatment: 'Whitening', rating: 5, date: '2 months ago', quote: 'The shade guide planner on the site gave me $420 and that is literally what I paid. Zero zings of sensitivity afterwards.' },
  ],
  stats: {
    rating: 4.9,
    reviewCount: 312,
    distribution: [
      { stars: 5, percent: 93, count: 290 },
      { stars: 4, percent: 5, count: 16 },
      { stars: 3, percent: 2, count: 6 },
      { stars: 2, percent: 0, count: 0 },
      { stars: 1, percent: 0, count: 0 },
    ],
  },
};

const FAQ_ITEMS = [
  { q: 'Are you taking new patients?', a: 'Yes — most new patients are seen within 7 days, with same-week openings reserved for toothaches and emergencies.' },
  { q: 'Do I need X-rays on the first visit?', a: 'Only if you are due. With your permission we request your latest set from your previous clinic first so you never pay twice.' },
  { q: 'I am nervous at the dentist. Can you help?', a: 'Check the comfort option when booking. We go slowly, show every step on screen first, use topical numbing gel, and pause the moment you raise a hand.' },
  { q: 'How does direct billing work?', a: 'Bring your benefits card or insurer details. We submit claims electronically to most Canadian insurers so you only pay any remaining co-pay.' },
  { q: 'Where are you located?', a: 'Suite 204, 812 Queen Street West — one block east of the 501 Queen streetcar stop at Claremont St, with bike racks right outside.' },
];

const state = {
  catalog: FALLBACK,
  route: 'home',
  curShadeState: 2, // Yellowish (C1)
  tgtShadeIndex: 0, // B1
  heroCoverage: 0,
  lastPriceShown: 620,
  planContext: '',
  planTopic: 'Not sure yet',
  planProvider: 'First available dentist',
  selectedTreatments: new Set(['checkup']),
  activeTreatmentCat: 'all',
  activeReviewFilter: 'All',
  featuredQuoteIdx: 0,
  selectedCaseIdx: 0,
  visitMode: 'video',
  selectedSlot: '',
  apiOnline: false,
  storageMode: 'stateless-demo',
  bookings: loadJson(STORAGE_BOOKINGS_KEY, []),
  customReviews: loadJson(STORAGE_REVIEWS_KEY, []),
};

const ROUTES = ['home', 'treatments', 'team', 'results', 'reviews', 'consultation'];
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, val) {
  try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
}

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function showToast(msg) {
  const stack = $('#toastStack');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => {
    el.style.transition = 'opacity 0.25s ease, transform 0.25s ease';
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    setTimeout(() => el.remove(), 260);
  }, 3200);
}

function starSvg(filled = true) {
  return `<svg viewBox="0 0 20 20" width="16" height="16" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M10 1.8l2.5 5.1 5.6.8-4 3.9.9 5.6-5-2.6-5 2.6.9-5.6-4-3.9 5.6-.8L10 1.8z"/></svg>`;
}

function renderStars(count = 5) {
  return Array.from({ length: 5 }, (_, i) => starSvg(i < count)).join('');
}

function animateNumber(el, from, to, prefix = '', suffix = '', decimals = 0, duration = 420) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || from === to) {
    el.textContent = `${prefix}${to.toFixed(decimals)}${suffix}`;
    return;
  }
  const start = performance.now();
  function tick(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    const val = from + (to - from) * eased;
    el.textContent = `${prefix}${decimals ? val.toFixed(decimals) : Math.round(val).toLocaleString()}${suffix}`;
    if (t < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// =========================================================
// Theme & Live Toronto Clinic Status
// =========================================================
function initTheme() {
  const saved = localStorage.getItem(STORAGE_THEME_KEY);
  if (saved === 'light' || saved === 'dark') {
    document.documentElement.dataset.theme = saved;
  }
  $('#themeToggle').addEventListener('click', () => {
    const isDark = document.documentElement.dataset.theme === 'dark'
      || (!document.documentElement.dataset.theme && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const next = isDark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    localStorage.setItem(STORAGE_THEME_KEY, next);
    showToast(`Switched to ${next} mode`);
  });
}

function updateClinicStatus() {
  const el = $('#clinicStatus');
  const txt = $('#clinicStatusText');
  try {
    const parts = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Toronto',
      weekday: 'short', hour: 'numeric', minute: 'numeric', hour12: false,
    }).formatToParts(new Date());
    const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
    const day = map.weekday;
    const mins = Number(map.hour) * 60 + Number(map.minute);
    let open = false, label = '';
    if (['Mon', 'Tue', 'Wed', 'Thu'].includes(day)) {
      if (mins >= 480 && mins < 1080) { open = true; label = 'Open today until 6 pm'; }
      else label = mins < 480 ? 'Opens today at 8 am' : 'Closed · Opens tomorrow 8 am';
    } else if (day === 'Fri') {
      if (mins >= 480 && mins < 900) { open = true; label = 'Open today until 3 pm'; }
      else label = mins < 480 ? 'Opens today at 8 am' : 'Closed · Opens Sat 9 am';
    } else if (day === 'Sat') {
      if (mins >= 540 && mins < 780) { open = true; label = 'Open today until 1 pm'; }
      else label = mins < 540 ? 'Opens today at 9 am' : 'Closed · Emergency line on Sun';
    } else {
      label = 'Sunday · Emergency line only';
    }
    el.classList.toggle('closed', !open);
    txt.textContent = label;
  } catch {
    txt.textContent = 'Queen West · Toronto';
  }
}

// =========================================================
// Routing & Animated Nav Indicator
// =========================================================
function getRouteFromLocation() {
  const hash = location.hash.replace(/^#\/?/, '').trim();
  if (ROUTES.includes(hash)) return hash;
  const path = location.pathname.replace(/^\/|\/$/g, '').trim();
  if (ROUTES.includes(path)) return path;
  return 'home';
}

function updateNavIndicator() {
  const nav = $('#mainNav');
  const indicator = $('#navIndicator');
  const active = nav.querySelector('a[aria-current="page"]:not(.btn)');
  if (!active || window.innerWidth <= 820) {
    indicator.style.opacity = '0';
    return;
  }
  indicator.style.opacity = '1';
  indicator.style.width = `${active.offsetWidth - 20}px`;
  indicator.style.transform = `translateX(${active.offsetLeft + 10}px)`;
}

function closeMobileMenu() {
  const nav = $('#mainNav');
  const btn = $('#menuToggle');
  nav.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  btn.textContent = 'Menu';
}

function setRoute(route, { focusHeading = false } = {}) {
  const r = ROUTES.includes(route) ? route : 'home';
  state.route = r;
  closeMobileMenu(); // Fixes menu button label desync on back/forward navigation!

  ROUTES.forEach((name) => {
    const sec = document.getElementById(name);
    if (!sec) return;
    const isActive = name === r;
    sec.hidden = !isActive;
    sec.classList.remove('page-enter');
    if (isActive) {
      void sec.offsetWidth;
      sec.classList.add('page-enter');
    }
  });

  $$('#mainNav a[data-r]').forEach((a) => {
    if (a.dataset.r === r) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

  const activeSec = document.getElementById(r);
  document.title = `${activeSec.dataset.title} | Marlow Dental (Concept)`;
  $('#ctaBar').hidden = r === 'consultation';

  if (r === 'consultation') {
    syncConsultCarryOver();
    if (!$('#consultDate').value) {
      setDefaultConsultDate();
    }
  }
  if (r === 'results') {
    triggerBeforeAfterHint();
  }

  requestAnimationFrame(() => {
    updateNavIndicator();
    observeReveals();
    if (focusHeading) {
      const h1 = activeSec.querySelector('h1');
      if (h1) {
        h1.setAttribute('tabindex', '-1');
        h1.focus({ preventScroll: true });
      }
    }
  });

  window.scrollTo({ top: 0, behavior: 'instant' });
}

function navigateTo(route) {
  location.hash = route === 'home' ? '#/' : `#/${route}`;
}

function carryPlanToConsult({ summary, topic, provider, notes }) {
  if (summary !== undefined) state.planContext = summary;
  if (topic) state.planTopic = topic;
  if (provider) state.planProvider = provider;
  if (notes !== undefined) {
    const notesEl = $('#consultForm [name="notes"]');
    if (notesEl) notesEl.value = notes;
  }
  navigateTo('consultation');
}

function syncConsultCarryOver() {
  const banner = $('#planBanner');
  const bannerText = $('#planBannerText');
  if (state.planContext) {
    banner.hidden = false;
    bannerText.textContent = state.planContext;
  } else {
    banner.hidden = true;
  }
  if (state.planTopic) {
    $('#consultTopic').value = state.planTopic;
  }
  if (state.planProvider) {
    $('#consultProvider').value = state.planProvider;
  }
}

// =========================================================
// Scroll Effects: Header Elevation, Progress Bar, Parallax, Reveals
// =========================================================
let revealObserver;
function observeReveals() {
  const activePage = document.getElementById(state.route);
  if (!activePage) return;
  const targets = $$('.reveal:not(.in)', activePage);
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    targets.forEach((el) => el.classList.add('in'));
    return;
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          // Fill rating bars when visible
          $$('.rbar-fill', entry.target).forEach((bar) => {
            bar.style.width = bar.dataset.targetW || '0%';
          });
          // Count-up stat numbers
          $$('[data-count]', entry.target).forEach((numEl) => {
            if (numEl.dataset.counted) return;
            numEl.dataset.counted = '1';
            const target = Number(numEl.dataset.count);
            const decimals = Number(numEl.dataset.decimals || 0);
            animateNumber(numEl, 0, target, numEl.dataset.prefix || '', numEl.dataset.suffix || '', decimals, 850);
          });
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  }
  targets.forEach((el, i) => {
    el.style.setProperty('--delay', `${Math.min(i * 65, 280)}ms`);
    revealObserver.observe(el);
  });
}

function initScrollEffects() {
  const header = $('#siteHeader');
  const progress = $('#scrollProgress');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 16);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progress.style.width = `${Math.min(100, (y / max) * 100)}%`;

      if (state.route === 'home' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        $$('.parallax-card img').forEach((img) => {
          const card = img.closest('.parallax-card');
          const speed = Number(card.dataset.parallax || 0);
          const rect = card.getBoundingClientRect();
          const offset = (rect.top - window.innerHeight * 0.5) * speed;
          img.style.transform = `translateY(${offset.toFixed(1)}px)`;
        });
      }
      ticking = false;
    });
  }, { passive: true });
}

// =========================================================
// Hero Shade Planner (Keyboard + Bridge + Insurance Toggle)
// =========================================================
function computePlanLocal(curIdx, tgtIdx, coveragePct) {
  const { shades, startingStates } = state.catalog;
  const fromIdx = startingStates[curIdx].shadeIndex;
  const gap = fromIdx - tgtIdx;
  const from = shades[fromIdx];
  const to = shades[tgtIdx];
  let title, description, price, duration, visits, tier, treatmentId;
  if (gap <= 0) {
    title = `You are already at ${to.code}`;
    description = 'A gentle checkup, scale and polish keeps your natural shade luminous.';
    price = 165; duration = '45 min'; visits = '1 visit'; tier = 'Maintenance'; treatmentId = 'checkup';
  } else if (gap <= 2) {
    title = `${from.code} → ${to.code}: take-home trays`;
    description = 'Custom-fitted trays worn 30 min a day for ~10 days. Two short studio visits.';
    price = 290; duration = '~10 days'; visits = '2 short visits'; tier = 'Take-home'; treatmentId = 'whitening';
  } else if (gap <= 4) {
    title = `${from.code} → ${to.code}: in-chair whitening`;
    description = 'One calm 75-minute session with sensitivity gel, plus a touch-up kit for home.';
    price = 420; duration = '75 min'; visits = '1 visit'; tier = 'In-chair'; treatmentId = 'whitening';
  } else {
    title = `${from.code} → ${to.code}: in-chair + trays`;
    description = 'A bigger lift, so we combine both methods safely with a sensitivity check first.';
    price = 620; duration = '2–3 weeks'; visits = '2–3 visits'; tier = 'Combined'; treatmentId = 'whitening';
  }
  const covered = Math.round(price * (coveragePct / 100));
  const outOfPocket = Math.max(0, price - covered);
  return {
    fromCode: from.code, fromHex: from.hex, targetCode: to.code, targetHex: to.hex,
    gap: Math.max(0, gap), title, description, price, outOfPocket, coveredAmount: covered,
    duration, visits, tier, treatmentId,
    consultTopic: treatmentId === 'checkup' ? 'Checkup and clean' : 'Whitening',
    monthly6: outOfPocket >= 300 ? Math.ceil(outOfPocket / 6) : null,
    monthly12: outOfPocket >= 500 ? Math.ceil(outOfPocket / 12) : null,
  };
}

function initShadePlanner() {
  const fan = $('#fan');
  const nowWrap = $('#nowButtons');
  const { shades, startingStates } = state.catalog;
  fan.innerHTML = '';
  nowWrap.innerHTML = '';

  shades.forEach((s, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'tab';
    b.setAttribute('role', 'radio');
    b.style.background = `linear-gradient(180deg, ${s.hex} 0%, ${s.edge} 100%)`;
    b.setAttribute('aria-label', `Shade ${s.code}, ${s.label}`);
    b.innerHTML = `<span class="tab-code">${s.code}</span><span class="tab-badge">Now</span>`;
    b.addEventListener('click', () => { state.tgtShadeIndex = i; renderShadePlanner(true); });
    b.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (i + 1) % shades.length;
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (i - 1 + shades.length) % shades.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = shades.length - 1;
      if (next !== null) {
        e.preventDefault();
        state.tgtShadeIndex = next;
        renderShadePlanner(true);
        fan.querySelectorAll('.tab')[next].focus();
      }
    });
    fan.appendChild(b);
  });

  startingStates.forEach((st, i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = st.label;
    b.addEventListener('click', () => { state.curShadeState = i; renderShadePlanner(true); });
    nowWrap.appendChild(b);
  });

  $$('#heroCoverage button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.heroCoverage = Number(btn.dataset.pct);
      $$('#heroCoverage button').forEach((b) => b.setAttribute('aria-pressed', b === btn));
      renderShadePlanner(true);
    });
  });

  $('#bookPlanBtn').addEventListener('click', (e) => {
    e.preventDefault();
    const p = computePlanLocal(state.curShadeState, state.tgtShadeIndex, state.heroCoverage);
    const covNote = state.heroCoverage ? ` (est. $${p.outOfPocket} w/ ${state.heroCoverage}% coverage)` : '';
    carryPlanToConsult({
      summary: `${p.title} — $${p.price}${covNote}`,
      topic: p.consultTopic,
      notes: `Interested in: ${p.title} ($${p.price}${covNote}).`,
    });
  });

  renderShadePlanner(false);
}

function renderShadePlanner(pulse) {
  const { startingStates } = state.catalog;
  const fromIdx = startingStates[state.curShadeState].shadeIndex;
  $('#todayHint').textContent = startingStates[state.curShadeState].summary;

  $$('#fan .tab').forEach((tab, i) => {
    const selected = i === state.tgtShadeIndex;
    tab.setAttribute('aria-pressed', selected);
    tab.setAttribute('aria-checked', selected);
    tab.tabIndex = selected ? 0 : -1;
    tab.classList.toggle('now', i === fromIdx);
  });
  $$('#nowButtons button').forEach((b, i) => b.setAttribute('aria-pressed', i === state.curShadeState));

  const p = computePlanLocal(state.curShadeState, state.tgtShadeIndex, state.heroCoverage);
  $('#bridgeFromSwatch').style.background = p.fromHex;
  $('#bridgeFromCode').textContent = p.fromCode;
  $('#bridgeToSwatch').style.background = p.targetHex;
  $('#bridgeToCode').textContent = p.targetCode;
  $('#bridgeFill').style.width = `${p.gap === 0 ? 10 : Math.min(100, (p.gap / 7) * 100)}%`;
  $('#bridgeDelta').textContent = p.gap === 0 ? 'Maintain shade' : `+${p.gap} shade${p.gap > 1 ? 's' : ''} brighter`;

  $('#planTier').textContent = p.tier;
  $('#planMeta').textContent = `${p.duration} · ${p.visits}`;
  $('#planTitle').textContent = p.title;
  $('#planDesc').textContent = p.description;

  const displayPrice = state.heroCoverage > 0 ? p.outOfPocket : p.price;
  const pricePrefix = p.gap === 0 && state.heroCoverage === 0 ? 'from $' : '$';
  animateNumber($('#planPrice'), state.lastPriceShown, displayPrice, pricePrefix, '', 0, 320);
  state.lastPriceShown = displayPrice;

  if (state.heroCoverage > 0) {
    $('#planPriceSub').textContent = `Standard $${p.price} · Est. insurance saves $${p.coveredAmount}`;
  } else if (p.monthly12) {
    $('#planPriceSub').textContent = `or ~$${p.monthly12}/mo over 12 months (0% interest)`;
  } else if (p.monthly6) {
    $('#planPriceSub').textContent = `or ~$${p.monthly6}/mo over 6 months (0% interest)`;
  } else {
    $('#planPriceSub').textContent = 'Written quote before any treatment begins';
  }

  if (pulse) {
    const card = $('#planCard');
    card.classList.remove('flash');
    void card.offsetWidth;
    card.classList.add('flash');
    if (nurseSayFn) {
      const msg = p.gap === 0 ? `${p.targetCode} is already bright — a polish keeps it fresh!` : `${p.fromCode} → ${p.targetCode}: ${p.tier} (${pricePrefix}${displayPrice})`;
      nurseSayFn(msg, 'excited', 3000);
    }
  }
}

// =========================================================
// Smooth Accordions (Home pricing + Consult FAQ)
// =========================================================
function buildAccordion(container, items) {
  container.innerHTML = items.map((item, idx) => `
    <div class="acc-item${item.open ? ' open' : ''}">
      <button type="button" class="acc-trigger" aria-expanded="${Boolean(item.open)}" aria-controls="${container.id}-p${idx}">
        <span>${escapeHtml(item.title)}</span>
        ${item.price ? `<span class="acc-price">${escapeHtml(item.price)}</span>` : ''}
        <span class="acc-plus" aria-hidden="true">+</span>
      </button>
      <div class="acc-panel" id="${container.id}-p${idx}">
        <div class="acc-inner">
          <p>${escapeHtml(item.body)}</p>
          ${item.ctaLabel ? `<div class="acc-foot"><span class="muted-xs">${escapeHtml(item.meta || '')}</span><a class="acc-link" href="#/consultation" data-topic="${escapeHtml(item.topic || 'Not sure yet')}">${escapeHtml(item.ctaLabel)} →</a></div>` : ''}
        </div>
      </div>
    </div>
  `).join('');

  $$('.acc-trigger', container).forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.closest('.acc-item');
      const isOpen = parent.classList.toggle('open');
      btn.setAttribute('aria-expanded', isOpen);
    });
  });

  $$('.acc-link', container).forEach((link) => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      carryPlanToConsult({ topic: link.dataset.topic, summary: `Inquiry: ${link.dataset.topic}` });
    });
  });
}

// =========================================================
// Treatments & Server-Side Insurance Estimator
// =========================================================
function renderTreatments() {
  const list = $('#treatmentList');
  const filtered = state.catalog.treatments.filter(
    (t) => state.activeTreatmentCat === 'all' || t.category === state.activeTreatmentCat
  );

  list.innerHTML = filtered.map((t) => {
    const selected = state.selectedTreatments.has(t.id);
    const monthly = t.priceFrom >= 500 ? ` · ~$${Math.ceil(t.priceFrom / 12)}/mo` : '';
    return `
      <article class="t-card${selected ? ' selected' : ''}" data-id="${t.id}">
        <div class="t-row">
          <img class="t-img" src="${t.image}" alt="${escapeHtml(t.alt)}" width="108" height="108" loading="lazy" decoding="async">
          <div>
            <div class="t-head">
              <div class="t-title-wrap">
                <h3>${escapeHtml(t.name)}</h3>
                ${t.badge ? `<span class="tag-mini">${escapeHtml(t.badge)}</span>` : ''}
              </div>
              <span class="t-price">from $${t.priceFrom.toLocaleString()}</span>
            </div>
            <div class="t-meta">
              <span>${escapeHtml(t.duration)}</span>
              <span>· ${escapeHtml(t.visits)}</span>
              <span>${escapeHtml(monthly)}</span>
            </div>
            <p class="t-desc">${escapeHtml(t.shortDesc)}</p>
            <div class="t-actions">
              <button type="button" class="btn ${selected ? 'btn-primary' : 'btn-outline'} btn-sm" data-toggle-est="${t.id}">
                ${selected ? '✓ In estimate' : '+ Add to estimate'}
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-book-treatment="${t.id}">Book this</button>
            </div>
          </div>
        </div>
        <ul class="t-includes">
          ${t.includes.map((inc) => `<li>${escapeHtml(inc)}</li>`).join('')}
        </ul>
      </article>
    `;
  }).join('');

  $$('[data-toggle-est]', list).forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.toggleEst;
      if (state.selectedTreatments.has(id)) {
        if (state.selectedTreatments.size === 1) return showToast('Keep at least one treatment in the estimate.');
        state.selectedTreatments.delete(id);
      } else {
        state.selectedTreatments.add(id);
      }
      renderTreatments();
      updateEstimator();
    });
  });

  $$('[data-book-treatment]', list).forEach((btn) => {
    btn.addEventListener('click', () => {
      const t = state.catalog.treatments.find((x) => x.id === btn.dataset.bookTreatment);
      if (!t) return;
      carryPlanToConsult({
        summary: `${t.name} (from $${t.priceFrom.toLocaleString()})`,
        topic: t.consultOption,
        notes: `Interested in: ${t.name} (${t.duration}, starting from $${t.priceFrom.toLocaleString()}).`,
      });
    });
  });
}

async function updateEstimator() {
  const ids = Array.from(state.selectedTreatments);
  const coveragePct = Number($('#estCoverage').value);
  const annualMaxRaw = $('#estAnnualMax').value.trim();
  $('#estCoverageVal').textContent = `${coveragePct}%`;

  const chipsWrap = $('#estSelected');
  chipsWrap.innerHTML = ids.map((id) => {
    const t = state.catalog.treatments.find((x) => x.id === id);
    return `<span class="est-chip">${escapeHtml(t?.name || id)}<button type="button" data-rm="${id}" aria-label="Remove ${escapeHtml(t?.name || id)}">×</button></span>`;
  }).join('');

  $$('[data-rm]', chipsWrap).forEach((b) => {
    b.addEventListener('click', () => {
      if (state.selectedTreatments.size === 1) return;
      state.selectedTreatments.delete(b.dataset.rm);
      renderTreatments();
      updateEstimator();
    });
  });

  let data = null;
  try {
    const res = await fetch('/api/estimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        treatmentIds: ids,
        coveragePct,
        annualRemaining: annualMaxRaw ? Number(annualMaxRaw) : null,
      }),
    });
    if (res.ok) data = await res.json();
  } catch {}

  if (!data) {
    // Graceful local fallback
    const subtotal = ids.reduce((s, id) => s + (state.catalog.treatments.find((x) => x.id === id)?.priceFrom || 0), 0);
    let covered = Math.round(subtotal * (coveragePct / 100));
    if (annualMaxRaw) covered = Math.min(covered, Number(annualMaxRaw));
    const outOfPocket = Math.max(0, subtotal - covered);
    data = {
      subtotal, estimatedCoverage: covered, outOfPocket,
      monthly6: outOfPocket >= 500 ? Math.ceil(outOfPocket / 6) : null,
      monthly12: outOfPocket >= 500 ? Math.ceil(outOfPocket / 12) : null,
    };
  }

  $('#estSubtotal').textContent = `$${data.subtotal.toLocaleString()}`;
  $('#estCovered').textContent = `−$${data.estimatedCoverage.toLocaleString()}`;
  $('#estTotal').textContent = `$${data.outOfPocket.toLocaleString()}`;
  const monthlyEl = $('#estMonthly');
  if (data.monthly12) {
    monthlyEl.hidden = false;
    monthlyEl.textContent = `0% financing: ~$${data.monthly12}/mo (12 mo) or ~$${data.monthly6}/mo (6 mo)`;
  } else {
    monthlyEl.hidden = true;
  }
}

function initTreatments() {
  $$('#treatmentFilters .filter-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      state.activeTreatmentCat = pill.dataset.cat;
      $$('#treatmentFilters .filter-pill').forEach((p) => p.setAttribute('aria-pressed', p === pill));
      renderTreatments();
    });
  });
  $('#estCoverage').addEventListener('input', updateEstimator);
  $('#estAnnualMax').addEventListener('input', updateEstimator);
  $('#estBookBtn').addEventListener('click', () => {
    const names = Array.from(state.selectedTreatments)
      .map((id) => state.catalog.treatments.find((x) => x.id === id)?.name)
      .filter(Boolean);
    const first = state.catalog.treatments.find((x) => state.selectedTreatments.has(x.id));
    const total = $('#estTotal').textContent;
    carryPlanToConsult({
      summary: `${names.join(' + ')} (est. ${total} w/ ${$('#estCoverage').value}% coverage)`,
      topic: first?.consultOption || 'Not sure yet',
      notes: `Estimate requested for: ${names.join(', ')}. Est. out-of-pocket: ${total} (${$('#estCoverage').value}% coverage).`,
    });
  });
  renderTreatments();
  updateEstimator();
}

// =========================================================
// Team Grid
// =========================================================
function renderTeam() {
  const grid = $('#teamGrid');
  grid.innerHTML = state.catalog.team.map((doc) => `
    <article class="team-card reveal">
      <div class="team-photo-wrap">
        <img src="${doc.image}" alt="Portrait of ${escapeHtml(doc.name)}" width="500" height="500" loading="lazy" decoding="async">
        <span class="team-opening">Next: ${escapeHtml(doc.nextOpening)}</span>
      </div>
      <div class="team-body">
        <h3>${escapeHtml(doc.name)}</h3>
        <p class="team-role">${escapeHtml(doc.role)}</p>
        <p class="team-bio">${escapeHtml(doc.bio)}</p>
        <div class="team-meta">
          <span><b>Credentials:</b> ${escapeHtml(doc.credentials)}</span>
          <span><b>Languages:</b> ${escapeHtml(doc.languages)}</span>
        </div>
        <div class="tags">${doc.tags.map((tag) => `<span>${escapeHtml(tag)}</span>`).join('')}</div>
        <button type="button" class="btn btn-outline btn-sm btn-block" data-book-doc="${escapeHtml(doc.name)}" data-doc-topic="${escapeHtml(doc.consultTopic)}">
          Request visit with ${escapeHtml(doc.name.split(' ')[0] === 'Dr.' ? doc.name.split(' ').slice(0, 2).join(' ') : doc.name.split(' ')[0])}
        </button>
      </div>
    </article>
  `).join('');

  $$('[data-book-doc]', grid).forEach((btn) => {
    btn.addEventListener('click', () => {
      carryPlanToConsult({
        summary: `Preferred clinician: ${btn.dataset.bookDoc}`,
        provider: btn.dataset.bookDoc,
        topic: btn.dataset.docTopic,
      });
    });
  });
}

// =========================================================
// Sculpted Anatomical Dental Before/After Showcase
// =========================================================
function renderDentalArchSvg(shadeHex, edgeHex, opts = {}) {
  // High-craft sculpted anatomical upper arch illustration with realistic gradients & specular light
  const uid = opts.uid || Math.random().toString(36).slice(2, 7);
  const toothSpecs = [
    { x: 118, w: 58, h: 98, y: 120, r: -10, kind: 'premolar' },
    { x: 174, w: 66, h: 116, y: 114, r: -5, kind: 'canine' },
    { x: 238, w: 68, h: 112, y: 112, r: -2, kind: 'lateral' },
    { x: 306, w: 84, h: 132, y: 108, r: -0.5, kind: 'central' },
    { x: 396, w: 84, h: 132, y: 108, r: 0.5, kind: 'central' },
    { x: 482, w: 68, h: 112, y: 112, r: 2, kind: 'lateral' },
    { x: 546, w: 66, h: 116, y: 114, r: 5, kind: 'canine' },
    { x: 610, w: 58, h: 98, y: 120, r: 10, kind: 'premolar' },
  ];

  const teethMarkup = toothSpecs.map((t, i) => {
    const rot = opts.misalign ? [-11, 8, -7, 10, -8, 6, -9, 12][i] : t.r;
    const dy = opts.misalign ? [8, -5, 6, -6, 7, -4, 6, -4][i] : 0;
    const gapShift = opts.gap ? (i < 4 ? -12 : 12) : 0;
    const isChipped = opts.chip === i;
    const isDark = opts.dark === i;
    const w = t.w;
    const h = t.h;
    const pathD = isChipped
      ? `M 6 0 Q ${w / 2} -10 ${w - 6} 0 Q ${w + 2} ${h * 0.45} ${w - 4} ${h - 14} L ${w * 0.68} ${h - 26} L ${w * 0.46} ${h - 16} L ${w * 0.24} ${h - 24} L 4 ${h - 6} Q -2 ${h * 0.45} 6 0 Z`
      : `M 7 0 Q ${w / 2} -12 ${w - 7} 0 Q ${w + 3} ${h * 0.5} ${w - 6} ${h - 10} Q ${w / 2} ${h + 6} 6 ${h - 10} Q -3 ${h * 0.5} 7 0 Z`;

    return `
      <g transform="translate(${t.x + gapShift} ${t.y + dy}) rotate(${rot} ${w / 2} ${h / 2})">
        <path d="${pathD}" fill="url(#enamel-${uid})" stroke="${edgeHex}" stroke-width="1.6"/>
        <path d="M 11 10 Q 17 ${h * 0.42} 14 ${h * 0.72}" stroke="#FFFFFF" stroke-width="${opts.gloss ? 7 : 4.5}" stroke-linecap="round" opacity="${opts.gloss ? 0.62 : 0.22}"/>
        <path d="M ${w - 14} 16 Q ${w - 18} ${h * 0.4} ${w - 15} ${h * 0.62}" stroke="#FFFFFF" stroke-width="2.5" stroke-linecap="round" opacity="${opts.gloss ? 0.32 : 0.1}"/>
        <ellipse cx="${w / 2}" cy="8" rx="${w * 0.34}" ry="9" fill="#B6767F" opacity="0.16"/>
        ${isDark ? `<ellipse cx="${w * 0.52}" cy="${h * 0.56}" rx="${w * 0.22}" ry="${h * 0.22}" fill="#4A3C26" opacity="0.82"/><ellipse cx="${w * 0.46}" cy="${h * 0.52}" rx="${w * 0.1}" ry="${h * 0.1}" fill="#2C2314" opacity="0.65"/>` : ''}
      </g>
    `;
  }).join('');

  return `
    <defs>
      <linearGradient id="lipBg-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#C96D7C"/>
        <stop offset="48%" stop-color="#9A4254"/>
        <stop offset="100%" stop-color="#762C3D"/>
      </linearGradient>
      <radialGradient id="cavity-${uid}" cx="50%" cy="48%" r="54%">
        <stop offset="0%" stop-color="#581C29"/>
        <stop offset="100%" stop-color="#22080E"/>
      </radialGradient>
      <linearGradient id="gumTop-${uid}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#CF7381"/>
        <stop offset="65%" stop-color="#E38B96"/>
        <stop offset="100%" stop-color="#BA606E"/>
      </linearGradient>
      <linearGradient id="enamel-${uid}" x1="0.15" y1="0" x2="0.85" y2="1">
        <stop offset="0%" stop-color="${shadeHex}"/>
        <stop offset="65%" stop-color="${shadeHex}"/>
        <stop offset="100%" stop-color="${edgeHex}"/>
      </linearGradient>
      <filter id="softShadow-${uid}" x="-10%" y="-10%" width="120%" height="130%">
        <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#1A050A" flood-opacity="0.45"/>
      </filter>
    </defs>
    <rect width="800" height="440" fill="url(#lipBg-${uid})"/>
    <ellipse cx="400" cy="222" rx="340" ry="150" fill="url(#cavity-${uid})"/>
    <g filter="url(#softShadow-${uid})">
      ${teethMarkup}
    </g>
    <!-- Lower subtle teeth arch -->
    <g opacity="0.52" transform="translate(0, 178)">
      ${[190, 250, 312, 376, 440, 502, 560].map((x) => `<rect x="${x}" y="86" width="54" height="58" rx="18" fill="${edgeHex}" opacity="0.85"/>`).join('')}
    </g>
    <!-- Upper scalloped gums -->
    <path d="M 0 0 H 800 V 128 C 725 148 670 112 620 128 C 570 144 525 106 475 124 C 445 135 422 104 400 126 C 378 104 355 135 325 124 C 275 106 230 144 180 128 C 130 112 75 148 0 128 Z" fill="url(#gumTop-${uid})"/>
    <!-- Lower soft lip contour -->
    <path d="M 0 440 H 800 V 310 C 660 368 530 388 400 388 C 270 388 140 368 0 310 Z" fill="#C96A7A"/>
    <path d="M 220 382 Q 400 412 580 382" fill="none" stroke="#F4BCC5" stroke-width="5" stroke-linecap="round" opacity="0.32"/>
  `;
}

const CASES = [
  {
    id: 'whitening', label: 'Whitening', title: 'In-chair brightness lift',
    summary: 'Shade A3.5 softened to luminous B1 in a single 75-minute visit with desensitizing mineral gel.',
    meta: [['Starting shade', 'A3.5 (warm)'], ['Result shade', 'B1 (bright natural)'], ['Visits', '1 visit (75 min)'], ['Fee', '$420']],
    topic: 'Whitening',
    before: () => renderDentalArchSvg('#C4A26F', '#A37E49', { uid: 'wb', gloss: false }),
    after: () => renderDentalArchSvg('#F6EFDC', '#E2D4B6', { uid: 'wa', gloss: true }),
  },
  {
    id: 'alignment', label: 'Alignment', title: 'Invisalign crowding correction',
    summary: 'Rotated front incisors and crowding aligned gently over 14 months with digital progress check-ins.',
    meta: [['Appliance', 'Clear aligners'], ['Timeline', '14 months'], ['Retainers', 'Vivera included'], ['Fee', 'from $4,200']],
    topic: 'Straighter teeth',
    before: () => renderDentalArchSvg('#E8D7B2', '#CFB98B', { uid: 'ab', misalign: true, gloss: true }),
    after: () => renderDentalArchSvg('#F3EAD3', '#DECFAE', { uid: 'aa', gloss: true }),
  },
  {
    id: 'chip', label: 'Chipped tooth', title: 'Same-day ceramic restoration',
    summary: 'A fractured front incisor scanned digitally and restored in a single visit with colour-matched porcelain.',
    meta: [['Material', 'Porcelain ceramic'], ['Visits', '1 visit (90 min)'], ['Warranty', '5-year studio'], ['Fee', 'from $210']],
    topic: 'Fillings or crowns',
    before: () => renderDentalArchSvg('#EEE0BF', '#D4C298', { uid: 'cb', chip: 3, gloss: true }),
    after: () => renderDentalArchSvg('#F4ECD8', '#E0D2B2', { uid: 'ca', gloss: true }),
  },
  {
    id: 'gap', label: 'Diastema gap', title: 'Two-veneer midline closure',
    summary: 'Conservative porcelain veneers closed the midline gap while preserving natural enamel proportions.',
    meta: [['Treatment', '2 minimal veneers'], ['Visits', '2 visits'], ['Prep', 'Ultra-conservative'], ['Fee', 'Quoted after scan']],
    topic: 'Whitening',
    before: () => renderDentalArchSvg('#EFE3C6', '#D7C59E', { uid: 'gb', gap: true, gloss: true }),
    after: () => renderDentalArchSvg('#F5EFE0', '#E0D4B7', { uid: 'ga', gloss: true }),
  },
  {
    id: 'filling', label: 'Old filling', title: 'Stained filling replacement',
    summary: 'An older, darkened restoration swapped seamlessly for modern nano-hybrid tooth-coloured composite.',
    meta: [['Material', 'Composite resin'], ['Time', '45 minutes'], ['Shade match', 'Exact enamel'], ['Fee', 'from $210']],
    topic: 'Fillings or crowns',
    before: () => renderDentalArchSvg('#ECDEC0', '#D1BC90', { uid: 'fb', dark: 4, gloss: true }),
    after: () => renderDentalArchSvg('#F3EAD3', '#DDD0B0', { uid: 'fa', gloss: true }),
  },
];

let baHintPlayed = false;
function updateBaPos(val) {
  const pct = Math.max(0, Math.min(100, Number(val)));
  const ba = $('#ba');
  ba.style.setProperty('--p', `${pct}%`);
  $('#baRange').value = pct;
  $('#baTagBefore').style.opacity = pct < 24 ? '0' : '1';
  $('#baTagAfter').style.opacity = pct > 76 ? '0' : '1';
}

function triggerBeforeAfterHint() {
  if (baHintPlayed || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  baHintPlayed = true;
  let step = 0;
  const start = performance.now();
  function anim(now) {
    const t = Math.min(1, (now - start) / 1100);
    // Gentle sweep 50 -> 68 -> 34 -> 50
    const val = 50 + Math.sin(t * Math.PI * 2) * 18 * (1 - t * 0.45);
    updateBaPos(val);
    if (t < 1 && step < 120) {
      step++;
      requestAnimationFrame(anim);
    } else {
      updateBaPos(50);
    }
  }
  setTimeout(() => requestAnimationFrame(anim), 220);
}

function selectCase(idx) {
  state.selectedCaseIdx = idx;
  const c = CASES[idx];
  $('#ba .before').innerHTML = c.before();
  $('#ba .after').innerHTML = c.after();
  $('#caseTag').textContent = c.label;
  $('#caseTitle').textContent = c.title;
  $('#caseSummary').textContent = c.summary;
  $('#caseMeta').innerHTML = c.meta.map(([k, v]) => `<div><dt>${escapeHtml(k)}</dt><dd>${escapeHtml(v)}</dd></div>`).join('');
  updateBaPos(50);
  $$('#cases .filter-pill').forEach((p, i) => p.setAttribute('aria-pressed', i === idx));
}

function initResults() {
  const wrap = $('#cases');
  wrap.innerHTML = CASES.map((c, i) => `<button type="button" class="filter-pill" role="radio" aria-checked="${i === 0}" aria-pressed="${i === 0}">${escapeHtml(c.label)}</button>`).join('');
  $$('#cases .filter-pill').forEach((btn, i) => {
    btn.addEventListener('click', () => {
      selectCase(i);
      $$('#cases .filter-pill').forEach((b, j) => b.setAttribute('aria-checked', j === i));
    });
  });
  $('#baRange').addEventListener('input', (e) => updateBaPos(e.target.value));
  $('#caseBookBtn').addEventListener('click', (e) => {
    e.preventDefault();
    const c = CASES[state.selectedCaseIdx];
    carryPlanToConsult({
      summary: `Similar result to: ${c.label} (${c.title})`,
      topic: c.topic,
      notes: `Interested in results similar to the "${c.label}" sample case.`,
    });
  });
  selectCase(0);
}

// =========================================================
// Reviews & Home Testimonial Rotator
// =========================================================
function getAllReviews() {
  return [...state.customReviews, ...state.catalog.reviews];
}

function renderRatingBars(targetId) {
  const dist = state.catalog.stats.distribution;
  const el = document.getElementById(targetId);
  el.innerHTML = dist.map((d) => `
    <div class="rbar">
      <span>${d.stars} ★</span>
      <div class="rbar-track"><div class="rbar-fill" data-target-w="${d.percent}%" style="width:${d.percent}%"></div></div>
      <span style="text-align:right">${d.percent}%</span>
    </div>
  `).join('');
}

function initHomeQuotes() {
  const reviews = state.catalog.reviews.slice(0, 4);
  const dots = $('#testiDots');
  dots.innerHTML = reviews.map((_, i) => `<button type="button" aria-pressed="${i === 0}" aria-label="Show review ${i + 1}"></button>`).join('');
  function show(i) {
    state.featuredQuoteIdx = i;
    const block = $('#homeQuoteBlock');
    block.classList.add('swapping');
    setTimeout(() => {
      const r = reviews[i];
      $('#homeQuoteText').textContent = `“${r.quote}”`;
      $('#homeQuoteAuthor').textContent = r.name;
      $('#homeQuoteContext').textContent = `${r.context} · ${r.treatment} · sample review`;
      block.classList.remove('swapping');
    }, 180);
    $$('#testiDots button').forEach((b, j) => b.setAttribute('aria-pressed', j === i));
  }
  $$('#testiDots button').forEach((b, i) => b.addEventListener('click', () => show(i)));
  $('.testi-main .stars').innerHTML = renderStars(5);
  renderRatingBars('homeRatingBars');
}

function renderReviews() {
  const all = getAllReviews();
  const categories = ['All', 'Checkup', 'Whitening', 'Invisalign', 'Kids', 'Emergency'];
  $('#reviewFilters').innerHTML = categories.map((c) => `<button type="button" class="filter-pill" data-rf="${c}" aria-pressed="${state.activeReviewFilter === c}">${c}</button>`).join('');
  $$('#reviewFilters .filter-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeReviewFilter = btn.dataset.rf;
      renderReviews();
    });
  });

  const filtered = all.filter((r) => state.activeReviewFilter === 'All' || r.treatment === state.activeReviewFilter);
  $('#reviewsGrid').innerHTML = filtered.map((r) => `
    <article class="rev-card">
      <div class="rev-top">
        <div class="stars" aria-label="${r.rating} out of 5 stars">${renderStars(r.rating)}</div>
        <span class="tag-mini">${escapeHtml(r.treatment)}</span>
      </div>
      <p>“${escapeHtml(r.quote)}”</p>
      <footer>
        <div><strong>${escapeHtml(r.name)}</strong><span>${escapeHtml(r.context)}</span></div>
        <span>${escapeHtml(r.date || 'Just now')}</span>
      </footer>
    </article>
  `).join('');
  $('#reviewsStars').innerHTML = renderStars(5);
  renderRatingBars('reviewsRatingBars');
}

// =========================================================
// Consultation Form, Live Slots & Saved Bookings
// =========================================================
function getTorontoDatePlus(days = 1) {
  const d = new Date(Date.now() + days * 86400_000);
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Toronto', year: 'numeric', month: '2-digit', day: '2-digit' }).format(d);
}

function setDefaultConsultDate() {
  let offset = 1;
  let candidate = getTorontoDatePlus(offset);
  // Skip Sunday
  const dt = new Date(`${candidate}T12:00:00Z`);
  if (dt.getUTCDay() === 0) candidate = getTorontoDatePlus(2);
  $('#consultDate').value = candidate;
  $('#consultDate').min = getTorontoDatePlus(0);
  loadSlots(candidate);
}

async function loadSlots(dateStr) {
  const grid = $('#slotsGrid');
  const label = $('#slotScheduleLabel');
  state.selectedSlot = '';
  if (!dateStr) {
    grid.innerHTML = '<div class="slots-empty">Pick a date to load studio times.</div>';
    return;
  }
  label.textContent = 'Checking live slots…';
  grid.innerHTML = '<div class="slots-empty">Loading availability…</div>';

  let data = null;
  try {
    const res = await fetch(`/api/availability?date=${encodeURIComponent(dateStr)}`);
    if (res.ok) data = await res.json();
  } catch {}

  if (!data) {
    // Offline fallback schedule
    const dt = new Date(`${dateStr}T12:00:00Z`);
    const dow = dt.getUTCDay();
    if (dow === 0) data = { open: false, label: 'Sunday — Emergency line only', slots: [] };
    else {
      const times = ['08:45', '09:30', '10:15', '11:00', '13:15', '14:00', '15:30', '16:15'];
      data = {
        open: true, label: dow === 6 ? '9:00 am – 1:00 pm' : '8:00 am – 6:00 pm',
        slots: times.map((t, i) => ({ time: t, label: t >= '12:00' ? `${Number(t.slice(0,2)) % 12 || 12}:${t.slice(3)} pm` : `${Number(t.slice(0,2))}:${t.slice(3)} am`, available: i !== 2 })),
      };
    }
  }

  label.textContent = data.open ? `${data.label} · ${data.slots.filter((s) => s.available).length} open` : data.label;
  if (!data.open || data.slots.length === 0) {
    grid.innerHTML = `<div class="slots-empty">Studio is closed on Sundays (emergency line only). Choose Monday–Saturday.</div>`;
    return;
  }

  grid.innerHTML = data.slots.map((s) => `
    <button type="button" class="slot-btn" role="radio" aria-checked="false" aria-pressed="false" data-time="${s.time}" ${s.available ? '' : 'disabled'}>
      ${escapeHtml(s.label)}
    </button>
  `).join('');

  $$('.slot-btn', grid).forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedSlot = btn.dataset.time;
      $$('.slot-btn', grid).forEach((b) => {
        const active = b === btn;
        b.setAttribute('aria-pressed', active);
        b.setAttribute('aria-checked', active);
      });
      clearFieldErr('preferredTime');
    });
  });
}

function setFieldErr(field, msg) {
  const errEl = $(`[data-err="${field}"]`);
  if (errEl) {
    errEl.textContent = msg;
    errEl.closest('.field')?.classList.toggle('invalid', Boolean(msg));
  }
}
function clearFieldErr(field) { setFieldErr(field, ''); }

function updateBookingsBadge() {
  const activeCount = state.bookings.filter((b) => b.status !== 'cancelled').length;
  const btn = $('#openBookingsBtn');
  const badge = $('#bookingsCount');
  btn.hidden = state.bookings.length === 0;
  badge.hidden = activeCount === 0;
  badge.textContent = String(activeCount);
}

function renderBookingsDialog() {
  const list = $('#bookingsList');
  if (state.bookings.length === 0) {
    list.innerHTML = '<p class="muted-sm">No consultation requests saved yet.</p>';
    return;
  }
  list.innerHTML = state.bookings.map((b, i) => `
    <div class="booking-item${b.status === 'cancelled' ? ' cancelled' : ''}">
      <div>
        <b>${escapeHtml(b.ref)} · ${escapeHtml(b.topic)} ${b.status === 'cancelled' ? '(Cancelled)' : ''}</b>
        <span>${escapeHtml(b.preferredDate || 'First available')}${b.preferredTimeLabel ? ` at ${escapeHtml(b.preferredTimeLabel)}` : ''} · ${escapeHtml(b.visitMode)}</span>
        <span>${escapeHtml(b.provider || 'First available dentist')}</span>
      </div>
      <div class="booking-actions">
        ${b.calendarUrl && b.status !== 'cancelled' ? `<a class="btn btn-outline btn-sm" href="${escapeHtml(b.calendarUrl)}" download>.ics</a>` : ''}
        ${b.status !== 'cancelled' ? `<button type="button" class="btn btn-outline btn-sm" data-cancel-idx="${i}">Cancel</button>` : ''}
      </div>
    </div>
  `).join('');

  $$('[data-cancel-idx]', list).forEach((btn) => {
    btn.addEventListener('click', async () => {
      const idx = Number(btn.dataset.cancelIdx);
      const b = state.bookings[idx];
      if (!b) return;
      try {
        await fetch('/api/consultations', {
          method: 'DELETE',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: b.token, ref: b.ref }),
        });
      } catch {}
      b.status = 'cancelled';
      saveJson(STORAGE_BOOKINGS_KEY, state.bookings);
      updateBookingsBadge();
      renderBookingsDialog();
      showToast(`Cancelled ${b.ref}`);
    });
  });
}

function initConsultForm() {
  const form = $('#consultForm');
  $$('#visitModeGroup button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.visitMode = btn.dataset.mode;
      $$('#visitModeGroup button').forEach((b) => b.setAttribute('aria-pressed', b === btn));
    });
  });

  $('#consultDate').addEventListener('change', (e) => {
    clearFieldErr('preferredDate');
    loadSlots(e.target.value);
  });

  $('#clearPlanBtn').addEventListener('click', () => {
    state.planContext = '';
    $('#planBanner').hidden = true;
  });

  ['name', 'email', 'phone'].forEach((f) => {
    const inp = form.querySelector(`[name="${f}"]`);
    if (inp) inp.addEventListener('input', () => clearFieldErr(f));
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    ['name', 'email', 'phone', 'preferredDate', 'preferredTime'].forEach(clearFieldErr);
    $('#formGlobalError').hidden = true;

    const fd = new FormData(form);
    const payload = {
      name: String(fd.get('name') || '').trim(),
      email: String(fd.get('email') || '').trim(),
      phone: String(fd.get('phone') || '').trim(),
      topic: String(fd.get('topic') || 'Not sure yet'),
      visitMode: state.visitMode,
      preferredDate: String(fd.get('preferredDate') || ''),
      preferredTime: state.selectedSlot,
      provider: String(fd.get('provider') || 'First available dentist'),
      planSummary: state.planContext,
      anxietySupport: $('#anxietyCheck').checked,
      notes: String(fd.get('notes') || '').trim(),
      website: String(fd.get('website') || ''),
    };

    const submitBtn = $('#submitConsultBtn');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Confirming…';

    try {
      const res = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const json = await res.json();
      if (!res.ok) {
        if (json.fieldErrors) {
          Object.entries(json.fieldErrors).forEach(([k, msg]) => setFieldErr(k, msg));
        }
        $('#formGlobalError').textContent = json.error || 'Could not submit request.';
        $('#formGlobalError').hidden = false;
        return;
      }

      const b = json.booking;
      state.bookings.unshift({ ...b, token: json.token, calendarUrl: json.calendarUrl });
      saveJson(STORAGE_BOOKINGS_KEY, state.bookings);
      updateBookingsBadge();

      $('#confirmTitle').textContent = `You're booked in, ${b.firstName}`;
      $('#confirmSubtitle').textContent = json.emailSent
        ? `Confirmation email sent to ${b.email}.`
        : `We saved your request for ${b.email} (demo mode — download the .ics invite below).`;
      $('#confirmRef').textContent = b.ref;
      $('#downloadIcsBtn').href = json.calendarUrl;
      $('#confirmDetails').innerHTML = `
        <div><dt>Topic</dt><dd>${escapeHtml(b.topic)}</dd></div>
        <div><dt>Format</dt><dd>${escapeHtml(b.visitMode === 'in-clinic' ? 'In-clinic (Queen West)' : b.visitMode === 'phone' ? 'Phone call' : 'Video call')}</dd></div>
        <div><dt>Requested slot</dt><dd>${escapeHtml(b.preferredDate || 'Flexible')}${b.preferredTimeLabel ? ` · ${escapeHtml(b.preferredTimeLabel)}` : ''}</dd></div>
        <div><dt>Clinician</dt><dd>${escapeHtml(b.provider)}</dd></div>
      `;
      form.hidden = true;
      $('#confirmCard').hidden = false;
      $('#copyRefBtn').onclick = () => {
        navigator.clipboard?.writeText(b.ref);
        showToast(`Copied ${b.ref}`);
      };
      showToast(`Confirmed ${b.ref}`);
    } catch {
      $('#formGlobalError').textContent = 'Network issue — please try again in a moment.';
      $('#formGlobalError').hidden = false;
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Confirm free consult';
    }
  });

  $('#bookAnotherBtn').addEventListener('click', () => {
    form.reset();
    state.selectedSlot = '';
    state.planContext = '';
    state.planTopic = 'Not sure yet';
    state.planProvider = 'First available dentist';
    $('#planBanner').hidden = true;
    $('#confirmCard').hidden = true;
    form.hidden = false;
    setDefaultConsultDate();
  });

  updateBookingsBadge();
}

// =========================================================
// Modals & API Health
// =========================================================
function initModals() {
  const designDlg = $('#designDialog');
  $('#whyBtn').addEventListener('click', () => designDlg.showModal());
  $('#closeDesignDialog').addEventListener('click', () => designDlg.close());
  $('#doneDesignDialog').addEventListener('click', () => designDlg.close());

  const revDlg = $('#reviewDialog');
  $('#addReviewBtn').addEventListener('click', () => revDlg.showModal());
  $('#closeReviewDialog').addEventListener('click', () => revDlg.close());
  $('#cancelReviewDialog').addEventListener('click', () => revDlg.close());
  $('#reviewForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    state.customReviews.unshift({
      id: `custom-${Date.now()}`,
      name: String(fd.get('name')).trim(),
      context: 'Added in demo',
      treatment: String(fd.get('treatment')),
      rating: Number(fd.get('rating')),
      date: 'Just now',
      quote: String(fd.get('quote')).trim(),
    });
    saveJson(STORAGE_REVIEWS_KEY, state.customReviews);
    e.target.reset();
    revDlg.close();
    state.activeReviewFilter = 'All';
    renderReviews();
    showToast('Sample review added locally');
  });

  const bookDlg = $('#bookingsDialog');
  $('#openBookingsBtn').addEventListener('click', () => {
    renderBookingsDialog();
    bookDlg.showModal();
  });
  $('#closeBookingsDialog').addEventListener('click', () => bookDlg.close());

  $('#apiStatusBtn').addEventListener('click', () => {
    showToast(state.apiOnline ? `API online · mode: ${state.storageMode}` : 'API offline · using local fallback');
  });
}

async function hydrateFromApi() {
  try {
    const [healthRes, catRes] = await Promise.all([
      fetch('/api/health'),
      fetch('/api/catalog'),
    ]);
    if (healthRes.ok) {
      const health = await healthRes.json();
      state.apiOnline = true;
      state.storageMode = health.storageMode || 'stateless-demo';
      $('#apiStatusBtn').classList.add('online');
      $('#apiStatusLabel').textContent = 'API Live';
    }
    if (catRes.ok) {
      const cat = await catRes.json();
      state.catalog = { ...FALLBACK, ...cat };
      initShadePlanner();
      renderTreatments();
      renderTeam();
      renderReviews();
      initHomeQuotes();
    }
  } catch {
    $('#apiStatusBtn').classList.add('offline');
    $('#apiStatusLabel').textContent = 'Offline mode';
  }
}

// =========================================================
// Glassmorphism Nurse Mascot — High-Sensitivity Reactive Guide
// =========================================================
let nurseSayFn = null;
function initNurseMascot() {
  const mascot = $('#nurseMascot');
  const body = $('#nurseBody');
  const face = $('#nurseFace');
  const pupils = $$('.nurse-pupil', mascot);
  const bubble = $('#nurseBubble');
  const bubbleText = $('#nurseBubbleText');
  const trigger = $('#nurseTrigger');
  const hideBtn = $('#nurseHideBtn');
  const restoreBtn = $('#nurseRestore');
  if (!mascot || !body || !face) return;

  let hidden = false;
  try { hidden = sessionStorage.getItem('marlow_nurse_hidden') === '1'; } catch {}
  if (hidden) {
    mascot.hidden = true;
    restoreBtn.hidden = false;
  }

  let bubbleTimer = null;
  let moodTimer = null;
  function setMood(mood, ms = 900) {
    mascot.classList.remove('happy', 'excited');
    if (mood) mascot.classList.add(mood);
    clearTimeout(moodTimer);
    if (mood) moodTimer = setTimeout(() => mascot.classList.remove(mood), ms);
  }
  function say(msg, mood = 'happy', duration = 4200) {
    if (mascot.hidden) return;
    bubbleText.textContent = msg;
    bubble.classList.add('show');
    if (mood) setMood(mood, Math.min(duration, 1600));
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => bubble.classList.remove('show'), duration);
  }
  nurseSayFn = say;

  // High-sensitivity spring-tracked cursor / touch gaze
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let targetX = 0, targetY = 0;
  let curX = 0, curY = 0;
  let targetRotZ = 0, curRotZ = 0;

  function updatePointer(clientX, clientY) {
    if (reduced || mascot.hidden) return;
    const rect = trigger.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const dx = clientX - cx;
    const dy = clientY - cy;
    const dist = Math.hypot(dx, dy) || 1;
    // Ultra-sensitive scaling with fast response near mascot and soft clamp far away
    const intensity = Math.min(1, dist / 210);
    targetX = (dx / dist) * intensity;
    targetY = (dy / dist) * intensity;
    targetRotZ = Math.max(-10, Math.min(10, dx / 42));
  }

  window.addEventListener('pointermove', (e) => updatePointer(e.clientX, e.clientY), { passive: true });
  window.addEventListener('touchmove', (e) => {
    const t = e.touches && e.touches[0];
    if (t) updatePointer(t.clientX, t.clientY);
  }, { passive: true });

  // Scroll sensitivity — subtle nod & glance when scrolling fast
  let lastScrollY = window.scrollY;
  window.addEventListener('scroll', () => {
    if (reduced || mascot.hidden) return;
    const delta = window.scrollY - lastScrollY;
    lastScrollY = window.scrollY;
    targetY = Math.max(-1, Math.min(1, targetY + delta * 0.015));
  }, { passive: true });

  function animateGaze() {
    if (!reduced && !mascot.hidden) {
      // Snappy spring follow for high sensitivity
      curX += (targetX - curX) * 0.24;
      curY += (targetY - curY) * 0.24;
      curRotZ += (targetRotZ - curRotZ) * 0.18;
      body.style.transform = `perspective(260px) rotateY(${(curX * 16).toFixed(2)}deg) rotateX(${(-curY * 14).toFixed(2)}deg) rotateZ(${(curRotZ * 0.45).toFixed(2)}deg)`;
      face.style.transform = `translate(${(curX * 6.5).toFixed(2)}px, ${(curY * 4.5).toFixed(2)}px)`;
      pupils.forEach((p) => {
        p.style.transform = `translate(${(curX * 2.2).toFixed(2)}px, ${(curY * 2.0).toFixed(2)}px)`;
      });
    }
    requestAnimationFrame(animateGaze);
  }
  requestAnimationFrame(animateGaze);

  // Natural blinking loop
  function scheduleBlink() {
    const wait = 2600 + Math.random() * 2800;
    setTimeout(() => {
      if (!mascot.hidden) {
        mascot.classList.add('blink');
        setTimeout(() => mascot.classList.remove('blink'), 135);
      }
      scheduleBlink();
    }, wait);
  }
  scheduleBlink();

  // Gentle hover excitement on interactive buttons
  document.addEventListener('pointerenter', (e) => {
    const btn = e.target.closest?.('.btn-primary, .tab');
    if (btn && !mascot.hidden) setMood('excited', 600);
  }, true);

  // Friendly greeting & quick cycling tips on click
  const tips = [
    'Need a hand picking a shade? Tap B1–A3.5!',
    'Every visit starts with a written quote.',
    'Feeling nervous? Check our gentle care box.',
    'Free 15-min video consults have live slots.',
  ];
  let tipIdx = 0;
  trigger.addEventListener('click', () => {
    say(tips[tipIdx % tips.length], 'excited', 4400);
    tipIdx++;
  });

  hideBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    mascot.hidden = true;
    restoreBtn.hidden = false;
    try { sessionStorage.setItem('marlow_nurse_hidden', '1'); } catch {}
  });
  restoreBtn.addEventListener('click', () => {
    mascot.hidden = false;
    restoreBtn.hidden = true;
    try { sessionStorage.removeItem('marlow_nurse_hidden'); } catch {}
    say('Welcome back! Happy to help.', 'happy', 3200);
  });

  // Welcome greeting shortly after load
  setTimeout(() => say('Hi! Need a hand picking a shade?', 'happy', 4600), 900);
}

// =========================================================
// Bootstrap
// =========================================================
function init() {
  initTheme();
  updateClinicStatus();
  setInterval(updateClinicStatus, 60_000);

  $('#menuToggle').addEventListener('click', () => {
    const nav = $('#mainNav');
    const open = nav.classList.toggle('open');
    const btn = $('#menuToggle');
    btn.setAttribute('aria-expanded', open);
    btn.textContent = open ? 'Close' : 'Menu';
  });

  window.addEventListener('hashchange', () => setRoute(getRouteFromLocation(), { focusHeading: true }));
  window.addEventListener('resize', updateNavIndicator);

  initShadePlanner();
  buildAccordion($('#homePricing'), state.catalog.treatments.slice(0, 4).map((t, i) => ({
    title: t.name,
    price: `from $${t.priceFrom.toLocaleString()}`,
    body: t.shortDesc,
    meta: `${t.duration} · ${t.visits}`,
    ctaLabel: 'Book this treatment',
    topic: t.consultOption,
    open: i === 0,
  })));
  buildAccordion($('#consultFaq'), FAQ_ITEMS.map((item, i) => ({
    title: item.q,
    body: item.a,
    open: i === 0,
  })));
  initHomeQuotes();
  initTreatments();
  renderTeam();
  initResults();
  renderReviews();
  initConsultForm();
  initModals();
  initScrollEffects();
  initNurseMascot();

  setRoute(getRouteFromLocation());
  hydrateFromApi();
}

init();
