const Notice = require('../models/Notice');

exports.getNotices = async (req, res, next) => {
  try {
    const notices = await Notice.find({}).sort({ createdAt: -1 });
    res.json(notices);
  } catch (error) {
    next(error);
  }
};

exports.createNotice = async (req, res, next) => {
  try {
    const { title, tag, urgent } = req.body;
    const date = new Date().toISOString().split('T')[0];
    const notice = new Notice({ title, date, tag, urgent });
    const createdNotice = await notice.save();
    res.status(201).json(createdNotice);
  } catch (error) {
    next(error);
  }
};

exports.deleteNotice = async (req, res, next) => {
  try {
    const notice = await Notice.findById(req.params.id);
    if (!notice) {
      res.status(404);
      throw new Error('Notice deployment element reference entity not found');
    }
    await Notice.deleteOne({ _id: req.params.id });
    res.json({ message: 'Notice record clean purge execution complete.' });
  } catch (error) {
    next(error);
  }
};