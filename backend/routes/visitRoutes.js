const express = require('express');
const router = express.Router();
const {
  createVisit,
  getUserVisits,
  getOwnerVisits,
  updateVisitStatus
} = require('../controllers/visitController');
const { protect, ownerOnly } = require('../middleware/authMiddleware');

router.post('/', protect, createVisit);
router.get('/user', protect, getUserVisits);
router.get('/owner', protect, ownerOnly, getOwnerVisits);
router.patch('/:id/status', protect, updateVisitStatus);

module.exports = router;
