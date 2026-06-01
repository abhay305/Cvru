const Subject = require('../models/Subject');

exports.getSubjectsBySem = async (req, res, next) => {
  try {
    const sem = parseInt(req.query.sem) || 1;
    const subjects = await Subject.find({ sem });
    res.json(subjects);
  } catch (error) {
    next(error);
  }
};