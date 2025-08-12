const express = require('express');
const router = express.Router();
const campusController = require('../controllers/campusController');

// Routes
router.get('/', campusController.getAllCampuses);
router.get('/:id', campusController.getCampusById);
router.post('/', campusController.addCampus);
router.put('/:id', campusController.updateCampus);
router.delete('/:id', campusController.deleteCampus);

module.exports = router;
