const express = require('express');
const router = express.Router();
const {
  getListings,
  getListingById,
  addReview,
  createListing,
  updateListing,
  deleteListing
} = require('../controllers/listingController');
const { protect, ownerOnly } = require('../middleware/authMiddleware');
const upload = require('../middleware/uploadMiddleware');

router.get('/', getListings);
router.get('/:id', getListingById);
router.post('/:id/reviews', protect, addReview);
router.post('/', protect, ownerOnly, upload.array('images', 5), createListing);
router.put('/:id', protect, ownerOnly, updateListing);
router.delete('/:id', protect, ownerOnly, deleteListing);

module.exports = router;
