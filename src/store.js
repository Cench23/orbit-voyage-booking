const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'runtime');
const file = path.join(dir, 'db.json');

function emptyDb() {
  return { bookings: [], notices: [], events: [] };
}

function load() {
  try {
    return { ...emptyDb(), ...JSON.parse(fs.readFileSync(file, 'utf8')) };
  } catch (err) {
    return emptyDb();
  }
}

const db = load();

function save() {
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, JSON.stringify(db, null, 2));
}

module.exports = { db, save };