const fs = require('fs');
const path = require('path');

const file = path.join(__dirname, '..', 'data', 'tours.json');
const tours = JSON.parse(fs.readFileSync(file, 'utf8')).tours;

function getTours() {
  return tours;
}

function findLaunch(launchId) {
  for (const tour of tours) {
    const launch = tour.launches.find((l) => l.launch_id === launchId);
    if (launch) return { tour, launch };
  }
  return null;
}

module.exports = { getTours, findLaunch };