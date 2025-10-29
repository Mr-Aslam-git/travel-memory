const mongoose = require('mongoose');
const EntrySchema = new mongoose.Schema({
  title: { type: String, required: true },
  location: { type: String },
  date: { type: Date, default: Date.now },
  notes: { type: String },
  image: { type: String }
}, { timestamps: true });
module.exports = mongoose.model('Entry', EntrySchema);
