const mongoose = require('mongoose');

const departmentSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  hod: { type: String, required: true },
  students: { type: Number, required: true },
  faculty: { type: Number, required: true },
  labs: { type: Number, required: true },
  icon: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Department', departmentSchema);