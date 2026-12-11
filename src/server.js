const express = require('express');
const path = require('path');
const { getTours } = require('./tours');
const { createBooking } = require('./bookings');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.get('/api/tours', (req, res) => {
  res.json({ tours: getTours() });
});

app.post('/api/bookings', (req, res) => {
  const result = createBooking(req.body);

  if (result.ok) {
    return res.status(201).json({ booking: result.booking });
  }

  // validation_failed = data tidak lengkap atau salah (400)
  // boarding_rejected = data benar, tapi penumpang tidak memenuhi syarat (422)
  const status = result.error === 'boarding_rejected' ? 422 : 400;
  res.status(status).json({ error: result.error, details: result.details });
});

app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'invalid_json', details: ['Request body is not valid JSON.'] });
  }
  res.status(500).json({ error: 'server_error', details: ['Something went wrong.'] });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Orbit Voyage running on http://localhost:${PORT}`);
});