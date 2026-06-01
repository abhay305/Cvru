const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema({
  name: { type: String, required: true },
  designation: { type: String, required: true },
  qual: { type: String, required: true },
  exp: { type: String, required: true },
  spec: { type: String, required: true },
  subjects: [{ type: String }],
  img: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Faculty', facultySchema);