require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/database');

const seedAdmin = require('./admin.seeder');
const seedConfig = require('./config.seeder');
const seedProducts = require('./product.seeder');
const { seedDemoUsers, seedDemoOrders } = require('./demo.seeder');

const runSeeders = async () => {
  try {
    console.log('Starting database seeding...');
    await connectDB();

    console.log('\n1. Seeding admin user...');
    await seedAdmin();

    console.log('\n2. Seeding configuration...');
    await seedConfig();

    console.log('\n3. Seeding products...');
    await seedProducts();

    console.log('\n4. Seeding demo users...');
    await seedDemoUsers();

    console.log('\n5. Seeding demo orders...');
    await seedDemoOrders();

    console.log('\n✅ Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

runSeeders();

