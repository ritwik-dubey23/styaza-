const Visit = require('../models/Visit');
const Listing = require('../models/Listing');

// @desc    Schedule a room tour visit
// @route   POST /api/visits
// @access  Private (Tenant)
const createVisit = async (req, res) => {
  try {
    const { listingId, visitDate, visitTime, contactPhone, notes } = req.body;

    const listing = await Listing.findById(listingId);
    if (!listing) {
      return res.status(404).json({ success: false, message: 'Property listing not found' });
    }

    const visit = await Visit.create({
      listing: listingId,
      user: req.user._id,
      owner: listing.owner,
      visitDate: visitDate || new Date(Date.now() + 86400000), // tomorrow
      visitTime: visitTime || '04:00 PM',
      contactPhone: contactPhone || req.user.phone,
      notes: notes || 'Physical room inspection & facility tour',
      status: 'pending'
    });

    const populatedVisit = await Visit.findById(visit._id)
      .populate('listing', 'title location price images address')
      .populate('owner', 'name email phone');

    res.status(201).json({
      success: true,
      data: populatedVisit
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get tenant's scheduled visits
// @route   GET /api/visits/user
// @access  Private (Tenant)
const getUserVisits = async (req, res) => {
  try {
    const visits = await Visit.find({ user: req.user._id })
      .populate('listing', 'title location price images address city spaceType')
      .populate('owner', 'name email phone avatar')
      .sort({ visitDate: 1 });

    res.json({
      success: true,
      count: visits.length,
      data: visits
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get owner's incoming visit requests
// @route   GET /api/visits/owner
// @access  Private (Owner)
const getOwnerVisits = async (req, res) => {
  try {
    const visits = await Visit.find({ owner: req.user._id })
      .populate('listing', 'title location price images spaceType')
      .populate('user', 'name email phone avatar')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      count: visits.length,
      data: visits
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update visit status (Confirm / Cancel)
// @route   PATCH /api/visits/:id/status
// @access  Private (Owner / Tenant)
const updateVisitStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const visit = await Visit.findById(req.params.id);

    if (!visit) {
      return res.status(404).json({ success: false, message: 'Visit schedule not found' });
    }

    visit.status = status || visit.status;
    await visit.save();

    res.json({
      success: true,
      data: visit
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createVisit,
  getUserVisits,
  getOwnerVisits,
  updateVisitStatus
};
