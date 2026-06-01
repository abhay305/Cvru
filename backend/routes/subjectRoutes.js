const express = require('express');
const router = express.Router();
const { getSubjectsBySem } = require('../controllers/subjectController');

router.get('/', getSubjectsBySem);

module.exports = router;