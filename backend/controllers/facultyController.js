const Faculty = require('../models/Faculty');

exports.getFaculty = async (req, res, next) => {
  try {
    const faculty = await Faculty.find({});
    res.json(faculty);
  } catch (error) {
    next(error);
  }
};