const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || process.env.LOCAL_MONGO_URI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.warn(`⚠️ Primary MongoDB connection failed (${error.message}). Attempting local database fallback...`);
    try {
      const fallbackConn = await mongoose.connect(process.env.LOCAL_MONGO_URI);
      console.log(`✅ MongoDB Connected (Local Fallback): ${fallbackConn.connection.host}`);
    } catch (fallbackError) {
      console.error(`❌ Database Connection Error: ${fallbackError.message}`);
      process.exit(1);
    }
  }
};

module.exports = connectDB;
