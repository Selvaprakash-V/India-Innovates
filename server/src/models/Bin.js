const mongoose = require('mongoose');

const BinSchema = new mongoose.Schema({
  label: { type: String, required: true },
  ward: { type: String },
  location: {
    type: { type: String, default: 'Point' },
    coordinates: { type: [Number], index: '2dsphere' }
  },
  fillLevel: { type: Number, default: 0 },
  status: { type: String, enum: ['empty', 'medium', 'full'], default: 'empty' },
  lastCollectedAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Bin', BinSchema);
