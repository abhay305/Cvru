const express = require('express');
const router = express.Router();
const { getDepartments } = require('../controllers/departmentController');
const path = require('path');

router.get('/', getDepartments);

// Secure Download endpoint route handler
router.get('/download/:code', (req, res, next) => {
  try {
    const deptCode = req.params.code.toLowerCase();
    
    // Maps the incoming code to the exact file saved in backend/public/syllabus/
    const fileName = `${deptCode}-syllabus.pdf`;
    const filePath = path.join(__dirname, '../public/syllabus', fileName);

    // Triggers a native browser file download stream
    res.download(filePath, fileName, (err) => {
      if (err) {
        res.status(404).json({ message: `Syllabus document for ${req.params.code} matrix was not found on this server.` });
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;