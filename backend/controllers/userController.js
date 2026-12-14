const User = require('../models/User');

// @desc    Toggle saved/favorite property
// @route   POST /api/users/saved
// @access  Private
const toggleSavedProperty = async (req, res) => {
  try {
    const { listingId } = req.body;
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const index = user.savedProperties.indexOf(listingId);
    let isSaved = false;

    if (index > -1) {
      user.savedProperties.splice(index, 1);
      isSaved = false;
    } else {
      user.savedProperties.push(listingId);
      isSaved = true;
    }

    await user.save();
    const updatedUser = await User.findById(user._id).populate('savedProperties');

    res.json({
      success: true,
      isSaved,
      data: updatedUser.savedProperties
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get user's saved properties
// @route   GET /api/users/saved
// @access  Private
const getSavedProperties = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({
      path: 'savedProperties',
      populate: { path: 'owner', select: 'name email phone avatar' }
    });

    res.json({
      success: true,
      data: user.savedProperties || []
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  toggleSavedProperty,
  getSavedProperties
};
