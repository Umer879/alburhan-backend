const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const programController = require('../controllers/programController');

// Multer storage setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});
const upload = multer({ storage: storage });

// ✅ Route to add program
router.post('/', upload.single('image'), programController.createProgram);

// ✅ Route to update program (with multer middleware added)
router.put('/:id', upload.single('image'), programController.updateProgram);

// Other routes
router.get('/', programController.getAllPrograms);
router.get('/:id', programController.getProgramById);
router.delete('/:id', programController.deleteProgram);

module.exports = router;
