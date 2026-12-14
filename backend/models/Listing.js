const mongoose = require('mongoose');

const listingSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Property title is required'],
    trim: true
  },
  description: {
    type: String,
    required: [true, 'Property description is required']
  },
  spaceType: {
    type: String,
    required: true,
    enum: ['Boys PG', 'Girls PG', 'Co-Living', 'Flat'],
    default: 'Co-Living'
  },
  price: {
    type: Number,
    required: [true, 'Monthly rent price is required']
  },
  deposit: {
    type: Number,
    default: 0
  },
  location: {
    type: String,
    required: [true, 'Locality/Area is required']
  },
  city: {
    type: String,
    default: 'Bengaluru'
  },
  address: {
    type: String,
    required: [true, 'Full address is required']
  },
  distanceText: {
    type: String,
    default: '2.0 km away'
  },
  transitText: {
    type: String,
    default: '300m to Metro Station'
  },
  images: [{
    url: { type: String, required: true },
    filename: { type: String, default: 'stayza_property' }
  }],
  sharingOptions: [{
    type: { type: String, default: 'Double Sharing' },
    price: { type: Number, default: 11500 }
  }],
  amenities: [{
    type: String
  }],
  foodIncluded: {
    type: Boolean,
    default: true
  },
  foodMenu: {
    breakfast: { type: String, default: 'South Indian / Poha / Tea & Coffee' },
    lunch: { type: String, default: 'Roti, Rice, Dal, Veg Curry, Curd' },
    dinner: { type: String, default: 'Special Paneer / Veg Meal, Milk' }
  },
  verified: {
    type: Boolean,
    default: true
  },
  zeroBrokerage: {
    type: Boolean,
    default: true
  },
  rating: {
    type: Number,
    default: 4.8
  },
  reviewsCount: {
    type: Number,
    default: 42
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Listing', listingSchema);
