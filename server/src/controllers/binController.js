const Bin = require('../models/Bin');

exports.listBins = async (req, res) => {
  const bins = await Bin.find();
  res.json(bins);
};
