const MIN_AGE = 12;
const MAX_AGE = 75;
const MAX_PASSENGERS = 6;
const HEALTH_OPTIONS = ['None', 'Chronic illness'];

// Mengubah "2000-05-20" menjadi { year, month, day }.
// Mengembalikan null kalau formatnya salah atau tanggalnya tidak ada (misal 2000-02-30).
function parseDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [year, month, day] = value.split('-').map(Number);
  const check = new Date(Date.UTC(year, month - 1, day));
  const valid =
    check.getUTCFullYear() === year &&
    check.getUTCMonth() === month - 1 &&
    check.getUTCDate() === day;
  return valid ? { year, month, day } : null;
}

// Menghitung umur pada tanggal launch, memakai tanggal UTC.
function ageOnLaunch(dob, launchAt) {
  const launch = new Date(launchAt);
  const year = launch.getUTCFullYear();
  const month = launch.getUTCMonth() + 1;
  const day = launch.getUTCDate();

  let age = year - dob.year;
  const birthdayPassed = month > dob.month || (month === dob.month && day >= dob.day);
  if (!birthdayPassed) age -= 1;
  return age;
}

// Memeriksa semua penumpang.
// Hasil: { ok, reasons, needsReview }
function checkBoarding(passengers, launchAt) {
  const reasons = [];
  let needsReview = false;

  if (!Array.isArray(passengers) || passengers.length < 1 || passengers.length > MAX_PASSENGERS) {
    reasons.push(`A booking must have 1 to ${MAX_PASSENGERS} passengers.`);
    return { ok: false, reasons, needsReview };
  }

  passengers.forEach((p, i) => {
    const person = p || {};
    const label = `Passenger ${i + 1}` + (person.full_name ? ` (${person.full_name})` : '');

    if (!person.full_name || String(person.full_name).trim() === '') {
      reasons.push(`${label}: full name is required.`);
    }

    if (!HEALTH_OPTIONS.includes(person.health_declaration)) {
      reasons.push(`${label}: health declaration must be "None" or "Chronic illness".`);
    } else if (person.health_declaration === 'Chronic illness') {
      needsReview = true;
    }

    const dob = parseDate(person.date_of_birth);
    if (!dob) {
      reasons.push(`${label}: date of birth must be a real date in YYYY-MM-DD format.`);
      return;
    }

    const age = ageOnLaunch(dob, launchAt);
    if (age < 0) {
      reasons.push(`${label}: date of birth is after the launch date.`);
    } else if (age < MIN_AGE) {
      reasons.push(`${label}: will be ${age} on the launch date; the minimum age is ${MIN_AGE}.`);
    } else if (age > MAX_AGE) {
      reasons.push(`${label}: will be ${age} on the launch date; passengers must be ${MAX_AGE} or younger.`);
    }
  });

  return { ok: reasons.length === 0, reasons, needsReview };
}

module.exports = { parseDate, ageOnLaunch, checkBoarding };