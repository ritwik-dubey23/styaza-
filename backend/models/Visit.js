const mongoose = require('mongoose');

const visitSchema = new mongoose.Schema({
  listing: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Listing',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  visitDate: {
    type: Date,
    required: [true, 'Visit date is required']
  },
  visitTime: {
    type: String,
    required: [true, 'Visit time slot is required'],
    default: '04:00 PM'
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'cancelled'],
    default: 'pending'
  },
  contactPhone: {
    type: String,
    default: '+91 98765 43210'
  },
  notes: {
    type: String,
    default: 'Physical room inspection & facility tour'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Visit', visitSchema);
