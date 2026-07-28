import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User.js';

(async () => {
  await mongoose.connect('mongodb://localhost:27017/social-media-composer');
  try {
    const user = await User.create({ username: 'testuser', email: 'test@example.com', password: 'password123' });
    console.log('User created:', user);
  } catch (err) {
    console.error('Error creating user:', err);
  }
  process.exit(0);
})();
