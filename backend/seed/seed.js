const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const dotenv = require('dotenv');
const connectDB = require('../src/config/db');
const Product = require('../src/models/Product');
const User = require('../src/models/User');
const sampleProducts = require('./sampleProducts');

dotenv.config();

const seedData = async () => {
  try {
    await connectDB();

    await Product.deleteMany();
    await User.deleteMany();

    await Product.insertMany(sampleProducts);

    const adminPassword = await bcrypt.hash('Admin@123', 10);
    await User.create({
      name: 'Admin User',
      email: 'admin@sportsstore.com',
      password: adminPassword,
      isAdmin: true
    });

    console.log('Seeding complete.');
    console.log('Admin login: admin@sportsstore.com / Admin@123');
    await mongoose.connection.close();
  } catch (error) {
    console.error(`Seeding failed: ${error.message}`);
    process.exit(1);
  }
};

seedData();
