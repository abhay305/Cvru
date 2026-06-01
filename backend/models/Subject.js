const mongoose = require('mongoose');

const subjectSchema = new mongoose.Schema({
  sem: { type: Number, required: true },
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  faculty: { type: String, required: true },
  credits: { type: Number, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Subject', subjectSchema);