const express = require('express');
const router = express.Router();

const {
  addDetail,
  getAllDetails,
  getDetailById,
  updateDetail,
  deleteDetail
} = require('../controllers/detailsController');

router.post('/', addDetail);
router.get('/', getAllDetails);
router.get('/:id', getDetailById);
router.put('/:id', updateDetail);
router.delete('/:id', deleteDetail);

module.exports = router;
