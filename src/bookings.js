const { findLaunch } = require('./tours');
const { checkBoarding } = require('./boarding');
const { db, save } = require('./store');

const LANGUAGES = ['ja', 'en', 'id'];

function isBlank(value) {
  return typeof value !== 'string' || value.trim() === '';
}

// Membuat ID baru: WEB-0001, WEB-0002, dst.
function nextBookingId() {
  const numbers = db.bookings
    .map((b) => /^WEB-(\d+)$/.exec(b.booking_id))
    .filter(Boolean)
    .map((m) => Number(m[1]));
  const next = (numbers.length ? Math.max(...numbers) : 0) + 1;
  return 'WEB-' + String(next).padStart(4, '0');
}

// Hasil: { ok: true, booking }  atau  { ok: false, error, details }
function createBooking(input) {
  const body = input || {};
  const problems = [];

  // 1. Field wajib
  for (const field of ['representative_name', 'email', 'phone']) {
    if (isBlank(body[field])) problems.push(`${field} is required.`);
  }
  if (!isBlank(body.email) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body.email.trim())) {
    problems.push('email must be a valid email address.');
  }
  if (!LANGUAGES.includes(body.preferred_language)) {
    problems.push(`preferred_language must be one of: ${LANGUAGES.join(', ')}.`);
  }

  // 2. Tour dan launch harus ada, dan launch harus milik tour itu
  let found = null;
  if (isBlank(body.tour_id)) problems.push('tour_id is required.');
  if (isBlank(body.launch_id)) {
    problems.push('launch_id is required.');
  } else {
    found = findLaunch(body.launch_id);
    if (!found) {
      problems.push(`launch_id "${body.launch_id}" does not exist.`);
    } else if (found.tour.tour_id !== body.tour_id) {
      problems.push(`launch_id "${body.launch_id}" does not belong to tour "${body.tour_id}".`);
    }
  }

  if (problems.length > 0) {
    return { ok: false, error: 'validation_failed', details: problems };
  }

  // 3. Syarat boarding (umur, jumlah penumpang, kesehatan)
  const boarding = checkBoarding(body.passengers, found.launch.launch_at);
  if (!boarding.ok) {
    return { ok: false, error: 'boarding_rejected', details: boarding.reasons };
  }

  // 4. Tentukan status, lalu simpan
  const booking = {
    booking_id: nextBookingId(),
    tour_id: body.tour_id,
    launch_id: body.launch_id,
    status: boarding.needsReview ? 'waiting_staff_review' : 'confirmed',
    representative_name: body.representative_name.trim(),
    email: body.email.trim().toLowerCase(),
    phone: body.phone.trim(),
    preferred_language: body.preferred_language,
    passenger_count: body.passengers.length,
    passengers: body.passengers.map((p) => ({
      full_name: p.full_name.trim(),
      date_of_birth: p.date_of_birth,
      health_declaration: p.health_declaration,
    })),
    created_at: new Date().toISOString(),
  };

  db.bookings.push(booking);
  save();
  return { ok: true, booking };
}

module.exports = { createBooking };