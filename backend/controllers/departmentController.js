const Department = require('../models/Department');

exports.getDepartments = async (req, res, next) => {
  try {
    const depts = await Department.find({});
    res.json(depts);
  } catch (error) {
    next(error);
  }
};