const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { getIsConnected } = require('../config/db');

// In-memory store fallback if MongoDB is not running locally
const memoryUsers = [];

const generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id || user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      address: user.address,
    },
    process.env.JWT_SECRET || 'bitezone_super_secret_jwt_key_2026_cravings_our_zone',
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' }
  );
};

// @desc    Register a new user
// @route   POST /api/auth/register
const register = async (req, res) => {
  try {
    const { name, phone, email, password, confirmPassword, address } = req.body;

    // Validation rules
    if (!name || !name.trim()) {
      return res.status(400).json({ message: 'Name cannot be empty' });
    }
    if (!phone || !phone.trim() || phone.trim().length < 8) {
      return res.status(400).json({ message: 'Phone number must be valid' });
    }
    if (!email || !email.includes('@')) {
      return res.status(400).json({ message: 'Email address must be valid' });
    }
    if (!password || password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters long' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Confirm password must match password' });
    }
    if (!address || !address.trim()) {
      return res.status(400).json({ message: 'Address cannot be empty' });
    }

    const cleanEmail = email.trim().toLowerCase();

    if (getIsConnected()) {
      // MongoDB Mode
      const userExists = await User.findOne({ email: cleanEmail });
      if (userExists) {
        return res.status(400).json({ message: 'An account with this email already exists.' });
      }

      const user = await User.create({
        name: name.trim(),
        phone: phone.trim(),
        email: cleanEmail,
        password, // Pre-save hook hashes password
        address: address.trim(),
      });

      return res.status(201).json({
        message: 'Account created successfully! Welcome to BiteZone.',
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
        },
      });
    } else {
      // Memory Store Mode
      const existing = memoryUsers.find((u) => u.email === cleanEmail);
      if (existing) {
        return res.status(400).json({ message: 'An account with this email already exists.' });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const newUser = {
        id: 'mem_user_' + Date.now(),
        name: name.trim(),
        phone: phone.trim(),
        email: cleanEmail,
        password: hashedPassword,
        address: address.trim(),
        createdAt: new Date(),
      };
      memoryUsers.push(newUser);

      return res.status(201).json({
        message: 'Account created successfully! Welcome to BiteZone.',
        user: {
          id: newUser.id,
          name: newUser.name,
          email: newUser.email,
          phone: newUser.phone,
          address: newUser.address,
        },
      });
    }
  } catch (error) {
    console.error('Register Error:', error);
    return res.status(500).json({ message: 'Server error during registration' });
  }
};

// @desc    Authenticate user & get token
// @route   POST /api/auth/login
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Invalid email or password.' });
    }

    const cleanEmail = email.trim().toLowerCase();

    if (getIsConnected()) {
      // MongoDB Mode
      const user = await User.findOne({ email: cleanEmail });

      // STRICT SECURITY REQUIREMENT:
      // If email doesn't exist OR password doesn't match: return "Invalid email or password."
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const isMatch = await user.matchPassword(password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const token = generateToken(user);
      return res.json({
        message: `Welcome back, ${user.name}! 👋`,
        token,
        user: {
          id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
        },
      });
    } else {
      // Memory Store Mode
      const user = memoryUsers.find((u) => u.email === cleanEmail);
      if (!user) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }

      const token = generateToken(user);
      return res.json({
        message: `Welcome back, ${user.name}! 👋`,
        token,
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          address: user.address,
        },
      });
    }
  } catch (error) {
    console.error('Login Error:', error);
    return res.status(500).json({ message: 'Server error during login' });
  }
};

// @desc    Get user profile
// @route   GET /api/auth/profile
const getProfile = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;

    if (getIsConnected()) {
      const user = await User.findById(userId).select('-password');
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }
      return res.json(user);
    } else {
      const user = memoryUsers.find((u) => u.id === userId);
      if (!user) {
        return res.json(req.user);
      }
      const { password, ...userWithoutPass } = user;
      return res.json(userWithoutPass);
    }
  } catch (error) {
    console.error('Get Profile Error:', error);
    return res.status(500).json({ message: 'Server error fetching profile' });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { name, phone, address } = req.body;

    if (getIsConnected()) {
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ message: 'User not found' });

      if (name) user.name = name.trim();
      if (phone) user.phone = phone.trim();
      if (address) user.address = address.trim();

      const updatedUser = await user.save();
      return res.json({
        message: 'Profile updated successfully',
        user: {
          id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          phone: updatedUser.phone,
          address: updatedUser.address,
        },
      });
    } else {
      const user = memoryUsers.find((u) => u.id === userId);
      if (user) {
        if (name) user.name = name.trim();
        if (phone) user.phone = phone.trim();
        if (address) user.address = address.trim();
      }
      return res.json({
        message: 'Profile updated successfully',
        user: {
          id: userId,
          name: name || req.user.name,
          email: req.user.email,
          phone: phone || req.user.phone,
          address: address || req.user.address,
        },
      });
    }
  } catch (error) {
    console.error('Update Profile Error:', error);
    return res.status(500).json({ message: 'Server error updating profile' });
  }
};

// @desc    Change user password
// @route   PUT /api/auth/change-password
const changePassword = async (req, res) => {
  try {
    const userId = req.user.id || req.user._id;
    const { currentPassword, newPassword, confirmNewPassword } = req.body;

    if (!currentPassword || !newPassword || !confirmNewPassword) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({ message: 'New password must be at least 6 characters long' });
    }

    if (newPassword !== confirmNewPassword) {
      return res.status(400).json({ message: 'Confirm new password must match new password' });
    }

    if (getIsConnected()) {
      const user = await User.findById(userId);
      if (!user) return res.status(404).json({ message: 'User not found' });

      // Verify current password
      const isMatch = await user.matchPassword(currentPassword);
      if (!isMatch) {
        return res.status(400).json({ message: 'Current password is incorrect' });
      }

      user.password = newPassword;
      await user.save();
      return res.json({ message: 'Password changed successfully' });
    } else {
      const user = memoryUsers.find((u) => u.id === userId);
      if (!user) {
        return res.status(404).json({ message: 'User not found' });
      }

      const isMatch = await bcrypt.compare(currentPassword, user.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Current password is incorrect' });
      }

      user.password = await bcrypt.hash(newPassword, 10);
      return res.json({ message: 'Password changed successfully' });
    }
  } catch (error) {
    console.error('Change Password Error:', error);
    return res.status(500).json({ message: 'Server error changing password' });
  }
};

module.exports = {
  register,
  login,
  getProfile,
  updateProfile,
  changePassword,
};
