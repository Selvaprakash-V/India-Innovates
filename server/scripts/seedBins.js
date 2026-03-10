const mongoose = require('mongoose');
const Bin = require('../src/models/Bin');
require('dotenv').config();

async function seed(){
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/wasteintel');
  const sample = [];
  for(let i=0;i<20;i++){
    sample.push({ label: `Bin-${i+1}`, ward: `Ward-${(i%4)+1}`, location: { type: 'Point', coordinates: [77.0 + Math.random()*0.1, 28.6 + Math.random()*0.1] }, fillLevel: Math.floor(Math.random()*101), status: ['empty','medium','full'][Math.floor(Math.random()*3)], lastCollectedAt: new Date(Date.now() - Math.random()*1000*3600*24*7) });
  }
  await Bin.deleteMany({});
  await Bin.insertMany(sample);
  console.log('Seeded bins');
  process.exit(0);
}

seed().catch(e=>{ console.error(e); process.exit(1) });
