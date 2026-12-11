const test = require('node:test');
const assert = require('node:assert');
const { parseDate, ageOnLaunch, checkBoarding } = require('../src/boarding');

// Tanggal launch yang dipakai di hampir semua tes: 15 Maret 2027 (UTC)
const LAUNCH = '2027-03-15T02:00:00Z';

// Pembantu kecil supaya tes pendek
function person(dob, health = 'None') {
  return { full_name: 'Test Person', date_of_birth: dob, health_declaration: health };
}

test('age: exactly 12 on the launch date is allowed', () => {
  assert.strictEqual(ageOnLaunch(parseDate('2015-03-15'), LAUNCH), 12);
  assert.strictEqual(checkBoarding([person('2015-03-15')], LAUNCH).ok, true);
});

test('age: one day before the 12th birthday is rejected', () => {
  assert.strictEqual(ageOnLaunch(parseDate('2015-03-16'), LAUNCH), 11);
  assert.strictEqual(checkBoarding([person('2015-03-16')], LAUNCH).ok, false);
});

test('age: one day before the 76th birthday is allowed (age 75)', () => {
  assert.strictEqual(ageOnLaunch(parseDate('1951-03-16'), LAUNCH), 75);
  assert.strictEqual(checkBoarding([person('1951-03-16')], LAUNCH).ok, true);
});

test('age: exactly 76 on the launch date is rejected', () => {
  assert.strictEqual(ageOnLaunch(parseDate('1951-03-15'), LAUNCH), 76);
  assert.strictEqual(checkBoarding([person('1951-03-15')], LAUNCH).ok, false);
});

test('age: the launch date is counted in UTC, not local time', () => {
  // 14 Maret 20:00 UTC = 15 Maret 05:00 di Jepang, tapi tanggal UTC-nya masih 14 Maret
  const lateLaunch = '2027-03-14T20:00:00Z';
  assert.strictEqual(ageOnLaunch(parseDate('2015-03-15'), lateLaunch), 11);
});

test('dates: impossible dates are rejected', () => {
  assert.strictEqual(parseDate('2000-02-30'), null);
  assert.strictEqual(parseDate('2001-02-29'), null);
  assert.notStrictEqual(parseDate('2000-02-29'), null);
  assert.strictEqual(parseDate('15/03/2015'), null);
});

test('dates: a birth date after the launch date is rejected', () => {
  const result = checkBoarding([person('2030-01-01')], LAUNCH);
  assert.strictEqual(result.ok, false);
});

test('passengers: 0 and 7 are rejected, 1 and 6 are allowed', () => {
  assert.strictEqual(checkBoarding([], LAUNCH).ok, false);
  assert.strictEqual(checkBoarding(Array(7).fill(person('1990-01-01')), LAUNCH).ok, false);
  assert.strictEqual(checkBoarding([person('1990-01-01')], LAUNCH).ok, true);
  assert.strictEqual(checkBoarding(Array(6).fill(person('1990-01-01')), LAUNCH).ok, true);
});

test('one ineligible passenger rejects the whole booking, with a clear reason', () => {
  const result = checkBoarding([person('1990-01-01'), person('2020-01-01')], LAUNCH);
  assert.strictEqual(result.ok, false);
  assert.strictEqual(result.reasons.length, 1);
  assert.match(result.reasons[0], /Passenger 2/);
});

test('chronic illness: accepted, but flagged for staff review', () => {
  const result = checkBoarding([person('1990-01-01', 'Chronic illness')], LAUNCH);
  assert.strictEqual(result.ok, true);
  assert.strictEqual(result.needsReview, true);
});

test('no chronic illness: no review needed', () => {
  const result = checkBoarding([person('1990-01-01', 'None')], LAUNCH);
  assert.strictEqual(result.needsReview, false);
});

test('chronic illness plus an ineligible passenger: rejected, not reviewed', () => {
  const result = checkBoarding(
    [person('1990-01-01', 'Chronic illness'), person('2020-01-01')],
    LAUNCH
  );
  assert.strictEqual(result.ok, false);
});