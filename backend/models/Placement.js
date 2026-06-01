const mongoose = require('mongoose');

const placementSchema = new mongoose.Schema({
  company: { type: String, required: true, unique: true },
  year: { type: Number, required: true },
  students: { type: Number, required: true },
  package: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Placement', placementSchema);