const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const entriesRouter = require('./routes/entries');
require('dotenv').config();
const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));
const MONGO = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tmj';
mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));
app.use('/api/entries', entriesRouter);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
