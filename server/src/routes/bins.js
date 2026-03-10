const router = require('express').Router();
const Bin = require('../models/Bin');
const { generateRoute } = require('../services/routeOptimizer');

router.get('/', async (req, res) => {
  const bins = await Bin.find().limit(500);
  res.json(bins);
});

router.post('/simulate', async (req, res) => {
  // Simulate creating/updating bins
  const { bins } = req.body;
  if (!bins) return res.status(400).json({ error: 'bins required' });
  await Promise.all(bins.map(async b => {
    await Bin.updateOne({ label: b.label }, { $set: b }, { upsert: true });
  }));
  res.json({ ok: true });
});

router.get('/optimize', async (req, res) => {
  const critical = await Bin.find({ status: 'full' }).limit(200);
  const route = generateRoute(critical.map(b => ({ id: b._id, coordinates: b.location.coordinates })));
  res.json({ route });
});

module.exports = router;
