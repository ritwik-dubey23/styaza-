const express = require('express');
const router = express.Router();
const { toggleSavedProperty, getSavedProperties } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');

router.post('/saved', protect, toggleSavedProperty);
router.get('/saved', protect, getSavedProperties);

module.exports = router;
