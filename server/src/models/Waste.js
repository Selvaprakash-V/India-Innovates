const mongoose = require('mongoose');

const WasteSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  imageUrl: { type: String },
  predictedCategory: { type: String },
  confidence: { type: Number },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Waste', WasteSchema);
