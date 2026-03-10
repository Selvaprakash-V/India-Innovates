const Waste = require('../models/Waste');

exports.listRecent = async (req, res) => {
  const items = await Waste.find().sort({ createdAt: -1 }).limit(50);
  res.json(items);
};
