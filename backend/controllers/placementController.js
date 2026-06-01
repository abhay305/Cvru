const Placement = require('../models/Placement');

exports.getPlacements = async (req, res, next) => {
  try {
    const placements = await Placement.find({});
    res.json(placements);
  } catch (error) {
    next(error);
  }
};