const mongoose = require('mongoose');

const noticeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: String, required: true },
  tag: { type: String, enum: ['Exam', 'Event', 'Academic'], required: true },
  urgent: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Notice', noticeSchema);