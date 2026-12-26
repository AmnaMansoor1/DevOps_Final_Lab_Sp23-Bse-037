const express = require('express');
const { calculateRemainingStock } = require('./stock');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Inventory API is running' });
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};

  try {
    const remaining = calculateRemainingStock(quantity, sold);
    res.json({ quantity, sold, remaining });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Inventory API running on port ${PORT}`);
});
