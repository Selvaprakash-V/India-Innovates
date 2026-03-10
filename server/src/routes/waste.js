const router = require('express').Router();
const axios = require('axios');
const Waste = require('../models/Waste');

const AI_URL = process.env.AI_SERVICE_URL || 'http://localhost:8001/predict';

router.post('/classify', async (req, res) => {
  // Expect body { imageUrl }
  const { imageUrl } = req.body;
  if (!imageUrl) return res.status(400).json({ error: 'imageUrl required' });
  try {
    const resp = await axios.post(AI_URL, { imageUrl });
    const { label, category, confidence } = resp.data;
    const w = new Waste({ imageUrl, predictedCategory: category, confidence });
    await w.save();
    res.json({ label, category, confidence });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: 'AI service error' });
  }
});

module.exports = router;
