const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
    return true;
  } catch (error) {
    console.error(`Database connection failed: ${error.message}`);
    console.warn('Running in degraded mode: product listing fallback is enabled.');
    return false;
  }
};

module.exports = connectDB;
