const Listing = require('../models/Listing');
const Review = require('../models/Review');

// @desc    Fetch all listings with filtering & search
// @route   GET /api/listings
// @access  Public
const getListings = async (req, res) => {
  try {
    const { search, spaceType, city, minPrice, maxPrice, foodIncluded, verified } = req.query;

    let query = {};

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { location: { $regex: search, $options: 'i' } },
        { city: { $regex: search, $options: 'i' } },
        { address: { $regex: search, $options: 'i' } }
      ];
    }

    if (spaceType && spaceType !== 'All') {
      query.spaceType = spaceType;
    }

    if (city && city !== 'All') {
      query.city = { $regex: city, $options: 'i' };
    }

    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    if (foodIncluded === 'true') {
      query.foodIncluded = true;
    }

    if (verified === 'true') {
      query.verified = true;
    }

    const listings = await Listing.find(query)
      .populate('owner', 'name email phone avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: listings.length,
      data: listings
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single listing details with populated reviews
// @route   GET /api/listings/:id
// @access  Public
const getListingById = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id)
      .populate('owner', 'name email phone avatar');

    if (!listing) {
      return res.status(404).json({ success: false, message: 'Listing not found' });
    }

    // Fetch associated reviews
    const reviews = await Review.find({ listing: req.params.id })
      .populate('user', 'name avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        ...listing.toObject(),
        reviewsList: reviews
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Invalid listing ID' });
  }
};

// @desc    Add review & rating to property
// @route   POST /api/listings/:id/reviews
// @access  Private (Tenant)
const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ success: false, message: 'Property listing not found' });
    }

    const review = await Review.create({
      listing: req.params.id,
      user: req.user._id,
      rating: Number(rating),
      comment
    });

    // Recalculate average rating & reviewsCount
    const allReviews = await Review.find({ listing: req.params.id });
    const avgRating = (
      allReviews.reduce((acc, item) => item.rating + acc, 0) / allReviews.length
    ).toFixed(1);

    listing.rating = Number(avgRating);
    listing.reviewsCount = allReviews.length;
    await listing.save();

    const populatedReview = await Review.findById(review._id).populate('user', 'name avatar');

    res.status(201).json({
      success: true,
      data: populatedReview,
      newRating: listing.rating,
      newReviewsCount: listing.reviewsCount
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create new listing (Owner)
// @route   POST /api/listings
// @access  Private/Owner
const createListing = async (req, res) => {
  try {
    const {
      title,
      description,
      spaceType,
      price,
      deposit,
      location,
      city,
      address,
      distanceText,
      transitText,
      imageUrl,
      amenities,
      foodIncluded,
      sharingOptions
    } = req.body;

    let imagesList = [];

    if (req.files && req.files.length > 0) {
      imagesList = req.files.map(file => ({
        url: file.path,
        filename: file.filename
      }));
    } else if (imageUrl) {
      imagesList = [{ url: imageUrl, filename: 'listing_image' }];
    } else {
      imagesList = [{
        url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=800&q=80',
        filename: 'default_room'
      }];
    }

    const listing = new Listing({
      title,
      description: description || 'Modern verified PG stay with top amenities and zero brokerage.',
      spaceType: spaceType || 'Co-Living',
      price: Number(price) || 11500,
      deposit: Number(deposit) || 0,
      location: location || 'Koramangala',
      city: city || 'Bengaluru',
      address: address || 'Block 4, Koramangala, Bengaluru',
      distanceText: distanceText || '1.8 km from city center',
      transitText: transitText || '400m to Metro Station',
      images: imagesList,
      amenities: Array.isArray(amenities) ? amenities : (amenities ? amenities.split(',') : ['WiFi', '3 Meals', 'Central AC', 'Daily Cleaning']),
      foodIncluded: foodIncluded !== undefined ? foodIncluded : true,
      sharingOptions: sharingOptions || [
        { type: 'Single Room', price: Number(price) ? Number(price) * 1.4 : 16000 },
        { type: 'Double Sharing', price: Number(price) || 11500 },
        { type: 'Triple Sharing', price: Number(price) ? Number(price) * 0.8 : 8500 }
      ],
      owner: req.user._id,
      verified: true,
      zeroBrokerage: true
    });

    const createdListing = await listing.save();
    res.status(201).json({
      success: true,
      data: createdListing
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update listing (Owner)
// @route   PUT /api/listings/:id
// @access  Private/Owner
const updateListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ success: false, message: 'Listing not found' });
    }

    if (listing.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to update this listing' });
    }

    const updatedListing = await Listing.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      data: updatedListing
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete listing (Owner)
// @route   DELETE /api/listings/:id
// @access  Private/Owner
const deleteListing = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);

    if (!listing) {
      return res.status(404).json({ success: false, message: 'Listing not found' });
    }

    if (listing.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized to delete this listing' });
    }

    await listing.deleteOne();
    res.json({ success: true, message: 'Listing deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  getListings,
  getListingById,
  addReview,
  createListing,
  updateListing,
  deleteListing
};
