const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const User = require('../models/User');
const Listing = require('../models/Listing');
const Visit = require('../models/Visit');

dotenv.config({ path: path.join(__dirname, '../.env') });

const seedDatabase = async () => {
  try {
    let mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/stayza';
    console.log('🌱 Connecting to MongoDB for database seeding...');
    try {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 3000 });
    } catch (atlasErr) {
      console.warn(`⚠️ Primary Atlas connection failed (${atlasErr.message}). Falling back to local MongoDB...`);
      mongoUri = process.env.LOCAL_MONGO_URI || 'mongodb://127.0.0.1:27017/stayza';
      await mongoose.connect(mongoUri);
    }
    
    console.log('✅ Connected to MongoDB successfully!');

    await User.deleteMany();
    await Listing.deleteMany();
    await Visit.deleteMany();
    console.log('🧹 Cleared existing database collections...');

    // Create Test Owner
    const owner = await User.create({
      name: 'Rajesh Kumar (Host)',
      email: 'rajesh.owner@gmail.com',
      password: 'password123',
      role: 'owner',
      phone: '+91 98450 12345',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80'
    });

    // Create Test Tenant
    const tenant = await User.create({
      name: 'Arjun Sharma',
      email: 'arjun@gmail.com',
      password: 'password123',
      role: 'tenant',
      phone: '+91 99123 45678',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
    });

    console.log('👤 Created default users (Owner: rajesh.owner@gmail.com, Tenant: arjun@gmail.com)');

    const sampleListings = [
      {
        title: 'Stanza Living - Boston House',
        description: 'Cozy modern aesthetic student PG in Koramangala with twin sharing beds, crisp white sheets, personal study desks, ergonomic chairs, and high-speed fiber internet.',
        spaceType: 'Girls PG',
        price: 11500,
        deposit: 0,
        location: '4th Block Koramangala',
        city: 'Bengaluru',
        address: '12th Main Road, 4th Block, Koramangala, Bengaluru, Karnataka 560034',
        distanceText: '2.4 km away',
        transitText: '300m to Sony World Signal & Metro',
        images: [
          { url: 'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80', filename: 'boston_1' },
          { url: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80', filename: 'boston_2' },
          { url: 'https://images.unsplash.com/photo-1507652313519-d4e9174996dd?auto=format&fit=crop&w=800&q=80', filename: 'boston_3' }
        ],
        sharingOptions: [
          { type: 'Single Private Room', price: 16500 },
          { type: 'Double Sharing', price: 11500 },
          { type: 'Triple Sharing', price: 8900 }
        ],
        amenities: ['High Speed WiFi', '3 Times Food', 'Central AC', 'Daily Housekeeping', 'Biometric Gate Security', 'Geyser', 'Washing Machine'],
        foodIncluded: true,
        foodMenu: {
          breakfast: 'Aloo Paratha / Idli Sambhar / Tea & Coffee',
          lunch: 'Paneer Butter Masala, Roti, Rice, Dal Fry, Salad',
          dinner: 'Veg Biryani / Chapati, Chana Masala, Sweet Dish'
        },
        verified: true,
        zeroBrokerage: true,
        rating: 4.8,
        reviewsCount: 124,
        owner: owner._id
      },
      {
        title: 'Zolo CyberHub Co-Living',
        description: 'Modern premium co-living lounge and studio suite in HSR Layout Sector 2 with gaming lounge, fitness gym, PS5 hub, and rooftop terrace.',
        spaceType: 'Co-Living',
        price: 14000,
        deposit: 5000,
        location: 'Sector 2, HSR Layout',
        city: 'Bengaluru',
        address: 'Sector 2, HSR Layout, Bengaluru, Karnataka 560102',
        distanceText: '4.1 km away',
        transitText: '5 mins to Tech Parks',
        images: [
          { url: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80', filename: 'zolo_1' },
          { url: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80', filename: 'zolo_2' }
        ],
        sharingOptions: [
          { type: 'Private Studio', price: 21000 },
          { type: 'Double Sharing', price: 14000 }
        ],
        amenities: ['Gym & Fitness Studio', 'PS5 Gaming Hub', 'High Speed WiFi', 'Weekly Cleaning', 'Power Backup', 'Smart TV', 'Cafeteria'],
        foodIncluded: true,
        foodMenu: {
          breakfast: 'Poha / Uttapam / Boiled Eggs / Juice',
          lunch: 'North Indian Thali, Curd, Pickle',
          dinner: 'Roti, Mixed Veg Curry, Jeera Rice'
        },
        verified: true,
        zeroBrokerage: true,
        rating: 4.6,
        reviewsCount: 89,
        owner: owner._id
      },
      {
        title: 'Sai Residency 1BHK Flat',
        description: 'Bright airy 1BHK fully furnished apartment in Indiranagar 100ft Road with modular kitchen, private balcony, and covered parking.',
        spaceType: 'Flat',
        price: 18500,
        deposit: 20000,
        location: '100ft Road, Indiranagar',
        city: 'Bengaluru',
        address: '100 Feet Rd, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
        distanceText: '3.2 km away',
        transitText: '400m to Indiranagar Metro',
        images: [
          { url: 'https://images.unsplash.com/photo-1560185007-c5ca9d2c014d?auto=format&fit=crop&w=1200&q=80', filename: 'sai_1' },
          { url: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=800&q=80', filename: 'sai_2' }
        ],
        sharingOptions: [
          { type: 'Full 1BHK Flat', price: 18500 }
        ],
        amenities: ['Private Balcony', 'Modular Kitchen', 'Washing Machine', 'Refrigerator', 'Covered Parking', '24/7 Security Guards'],
        foodIncluded: false,
        foodMenu: {
          breakfast: 'Self Cooking Kitchen Available',
          lunch: 'Self Cooking Kitchen Available',
          dinner: 'Self Cooking Kitchen Available'
        },
        verified: true,
        zeroBrokerage: true,
        rating: 4.9,
        reviewsCount: 42,
        owner: owner._id
      },
      {
        title: 'Aura Premium Boys PG & Hostel',
        description: 'Spacious verified boys hostel near Christ University Main Gate, Koramangala. Includes 3 delicious meals daily and fiber optical internet.',
        spaceType: 'Boys PG',
        price: 9500,
        deposit: 0,
        location: 'Near Christ College, Koramangala',
        city: 'Bengaluru',
        address: 'SG Palya, Near Christ University, Bengaluru 560029',
        distanceText: '1.2 km away',
        transitText: '10 min walk to Christ Gate',
        images: [
          { url: 'https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80', filename: 'aura_1' },
          { url: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80', filename: 'aura_2' }
        ],
        sharingOptions: [
          { type: 'Single Room', price: 14500 },
          { type: 'Double Sharing', price: 9500 },
          { type: 'Four Sharing', price: 7200 }
        ],
        amenities: ['3 Meals Included', 'High Speed WiFi', 'Study Desks', 'Biometric Entry', 'Laundry Service', 'Geyser', 'CCTV Security'],
        foodIncluded: true,
        foodMenu: {
          breakfast: 'Upma / Bread Butter / Milk & Tea',
          lunch: 'Rajma Chawal, Roti, Curd',
          dinner: 'Veg Thali / Egg Curry on Weekends'
        },
        verified: true,
        zeroBrokerage: true,
        rating: 4.7,
        reviewsCount: 156,
        owner: owner._id
      }
    ];

    const createdListings = await Listing.insertMany(sampleListings);
    console.log(`🏡 Seeded ${createdListings.length} Stayza properties successfully!`);

    await Visit.create({
      listing: createdListings[0]._id,
      user: tenant._id,
      owner: owner._id,
      visitDate: new Date(Date.now() + 86400000 * 2),
      visitTime: '04:30 PM',
      contactPhone: '+91 99123 45678',
      status: 'confirmed',
      notes: 'Interested in Double Sharing room with food included.'
    });

    console.log('📅 Seeded sample visit schedule!');
    console.log('✅ Seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDatabase();
