import { CLINIC_INFO, SHADES, STARTING_STATES, TREATMENTS, TEAM, REVIEWS, jsonResponse } from './_lib.js';

export default function handler(req, res) {
  if (req.method !== 'GET') {
    return jsonResponse(res, 405, { error: 'Method not allowed' });
  }
  return jsonResponse(res, 200, {
    clinic: CLINIC_INFO,
    shades: SHADES,
    startingStates: STARTING_STATES,
    treatments: TREATMENTS,
    team: TEAM,
    reviews: REVIEWS,
    stats: {
      rating: 4.9,
      reviewCount: 312,
      avgWaitMinutes: 4,
      distribution: [
        { stars: 5, percent: 93, count: 290 },
        { stars: 4, percent: 5, count: 16 },
        { stars: 3, percent: 2, count: 6 },
        { stars: 2, percent: 0, count: 0 },
        { stars: 1, percent: 0, count: 0 },
      ],
    },
  });
}
