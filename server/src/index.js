const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

connectDB();

// Routes
app.use('/api/bins', require('./routes/bins'));
app.use('/api/waste', require('./routes/waste'));

app.get('/', (req, res) => res.send({ ok: true, service: 'waste-intel-server' }));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
