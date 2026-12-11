const express = require('express');
const path = require('path');
const { getTours } = require('./tours');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/tours', (req, res) => {
  res.json({ tours: getTours() });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Orbit Voyage running on http://localhost:${PORT}`);
});