import { TREATMENTS, computeShadePlan, jsonResponse, readJsonBody } from './_lib.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return jsonResponse(res, 405, { error: 'Method not allowed' });
  }
  let body;
  try {
    body = await readJsonBody(req);
  } catch (err) {
    return jsonResponse(res, 400, { error: err.message });
  }

  const coveragePct = Math.min(100, Math.max(0, Number(body.coveragePct) || 0));
  const annualRemaining = body.annualRemaining != null && body.annualRemaining !== ''
    ? Math.max(0, Number(body.annualRemaining) || 0)
    : null;

  // Mode 1: Shade planner estimate
  if (body.curIndex != null || body.tgtIndex != null) {
    const shadePlan = computeShadePlan(body.curIndex, body.tgtIndex, coveragePct);
    if (annualRemaining !== null && shadePlan.coveredAmount > annualRemaining) {
      shadePlan.coveredAmount = Math.round(annualRemaining);
      shadePlan.outOfPocket = Math.max(0, shadePlan.price - shadePlan.coveredAmount);
      shadePlan.monthly6 = shadePlan.outOfPocket >= 300 ? Math.ceil(shadePlan.outOfPocket / 6) : null;
      shadePlan.monthly12 = shadePlan.outOfPocket >= 500 ? Math.ceil(shadePlan.outOfPocket / 12) : null;
      shadePlan.cappedByAnnualMax = true;
    }
    return jsonResponse(res, 200, { mode: 'shade', plan: shadePlan });
  }

  // Mode 2: Multi-treatment estimate
  const selectedIds = Array.isArray(body.treatmentIds) ? body.treatmentIds : ['checkup'];
  const items = selectedIds
    .map((id) => TREATMENTS.find((t) => t.id === id))
    .filter(Boolean);

  if (items.length === 0) {
    return jsonResponse(res, 400, { error: 'Select at least one treatment.' });
  }

  let subtotal = 0;
  let estimatedCoverage = 0;
  const breakdown = items.map((item) => {
    const effectivePct = body.coveragePct != null ? coveragePct / 100 : item.insuranceTypical;
    const itemCovered = Math.round(item.priceFrom * effectivePct);
    subtotal += item.priceFrom;
    estimatedCoverage += itemCovered;
    return {
      id: item.id,
      name: item.name,
      priceFrom: item.priceFrom,
      duration: item.duration,
      coveragePct: Math.round(effectivePct * 100),
      estimatedCovered: itemCovered,
      estimatedPatient: Math.max(0, item.priceFrom - itemCovered),
    };
  });

  let capped = false;
  if (annualRemaining !== null && estimatedCoverage > annualRemaining) {
    estimatedCoverage = Math.round(annualRemaining);
    capped = true;
  }

  const outOfPocket = Math.max(0, subtotal - estimatedCoverage);
  const monthly6 = outOfPocket >= 500 ? Math.ceil(outOfPocket / 6) : null;
  const monthly12 = outOfPocket >= 500 ? Math.ceil(outOfPocket / 12) : null;

  return jsonResponse(res, 200, {
    mode: 'treatments',
    subtotal,
    estimatedCoverage,
    cappedByAnnualMax: capped,
    outOfPocket,
    monthly6,
    monthly12,
    breakdown,
  });
}
