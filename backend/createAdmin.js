const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Profile = require('./models/Profile');

dotenv.config();

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if admin exists
    const existingAdmin = await User.findOne({ email: 'admin@aitu.edu.kz' });
    
    if (existingAdmin) {
      // Update to admin role
      existingAdmin.role = 'admin';
      await existingAdmin.save();
      console.log('Existing user updated to admin role');
    } else {
      // Create new admin user
      const admin = await User.create({
        email: 'admin@aitu.edu.kz',
        password: 'admin123',
        role: 'admin'
      });

      // Create admin profile
      await Profile.create({
        user: admin._id,
        firstName: 'Admin',
        lastName: 'AITU',
        gender: 'other',
        hobbies: 'Managing the platform',
        country: 'Kazakhstan'
      });

      console.log('Admin created successfully!');
    }

    console.log('\n=== ADMIN CREDENTIALS ===');
    console.log('Email: admin@aitu.edu.kz');
    console.log('Password: admin123');
    console.log('=========================\n');

    process.exit(0);
  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
};

createAdmin();
