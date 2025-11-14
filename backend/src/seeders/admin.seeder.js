const User = require('../models/User');
const bcrypt = require('bcryptjs');

const seedAdmin = async () => {
  try {
    let admin = await User.findOne({ role: 'admin' });
    const hashedPassword = await bcrypt.hash(process.env.ADMIN_PASSWORD || 'Admin@123', 10);

    if (admin) {
      // Always update password to ensure it's set correctly
      const adminWithPassword = await User.findOne({ role: 'admin' }).select('+password');
      const currentPassword = adminWithPassword?.password;
      
      if (!currentPassword) {
        // No password set, update it
        admin.password = hashedPassword;
        admin.phone = admin.phone || '+919999999999';
        admin.email = admin.email || process.env.ADMIN_EMAIL || 'admin@kisango.com';
        admin.name = admin.name || 'Admin User';
        admin.kycStatus = 'approved';
        admin.kycVerified = true;
        admin.isActive = true;
        await admin.save();
        console.log('Admin user password set');
      } else {
        // Check if password matches
        const passwordMatches = await bcrypt.compare(process.env.ADMIN_PASSWORD || 'Admin@123', currentPassword);
        if (!passwordMatches) {
          admin.password = hashedPassword;
          await admin.save();
          console.log('Admin user password updated');
        } else {
          console.log('Admin user already exists with correct password');
        }
      }
      return admin;
    }

    // Create new admin
    admin = new User({
      phone: '+919999999999',
      name: 'Admin User',
      email: process.env.ADMIN_EMAIL || 'admin@kisango.com',
      role: 'admin',
      kycStatus: 'approved',
      kycVerified: true,
      password: hashedPassword,
      isActive: true,
    });

    await admin.save();
    console.log('Admin user created successfully');
    return admin;
  } catch (error) {
    console.error('Error seeding admin:', error);
    throw error;
  }
};

module.exports = seedAdmin;

