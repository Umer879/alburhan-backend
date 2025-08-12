require('dotenv').config(); // Load environment variables
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Super Admin Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check if email matches the super admin email from .env
    if (email !== process.env.SUPERADMIN_EMAIL) {
      return res.status(401).json({ message: 'Unauthorized user' });
    }

    // Compare password with hashed password in .env
    const isMatch = await bcrypt.compare(password, process.env.SUPERADMIN_PASSWORD);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { email: process.env.SUPERADMIN_EMAIL, role: 'superadmin' },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.status(200).json({
      message: 'Super Admin Login Successful',
      token,
    });

  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({ message: 'Server Error', error });
  }
};
