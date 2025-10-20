// Ensure Cloudinary config loads once on server start
import '../config/cloudinary.js';
import User from '../models/User.js';
import { genSalt, hash, compare } from 'bcryptjs';
import pkg from 'jsonwebtoken';
import crypto from 'crypto';
import emailService from '../services/emailService.js';

const { sign } = pkg;

export async function signup(req, res) {
  const { name, email, password } = req.body;

  try {
    console.log('Signup attempt for:', email);
    
    const userExists = await User.findOne({ email });
    if (userExists)
      return res.status(400).json({ message: 'User already exists' });

    const salt = await genSalt(10);
    const hashedPass = await hash(password, salt);
    const token = crypto.randomBytes(32).toString('hex');

    const newUser = new User({
      name,
      email,
      password: hashedPass,
      verificationToken: token,
    });

    await newUser.save();
    console.log('User saved successfully');

    // Send verification email using email service
    console.log('Attempting to send verification email...');
    const emailSent = await emailService.sendVerificationEmail(email, token);
    console.log('Email sent result:', emailSent);

    res
      .status(201)
      .json({ message: 'Registered! Check your email for verification.' });
  } catch (err) {
    console.error('Signup Error Details:', err);
    console.error('Error stack:', err.stack);
    res.status(500).json({ message: 'Error in signup', error: err.message });
  }
}

export async function verifyEmail(req, res) {
  const { token } = req.query;

  try {
    const user = await User.findOne({ verificationToken: token });
    if (!user) return res.status(400).json({ message: 'Invalid token' });

    user.isVerified = true;
    user.verificationToken = null;
    await user.save();

    res.status(200).json({ message: 'Email verified successfully' });
  } catch (err) {
    console.error('Verification Error:', err);
    res.status(500).json({ message: 'Error in email verification' });
  }
}

export async function signin(req, res) {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: 'User not found' });

    if (!user.isVerified)
      return res
        .status(403)
        .json({ message: 'Please verify your email first' });

    const isMatch = await compare(password, user.password);
    if (!isMatch)
      return res.status(401).json({ message: 'Invalid credentials' });

    const token = sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    });

    console.log('Login successful for user:', { id: user._id, email: user.email, role: user.role });

    res.status(200).json({
      token,
      user: { id: user._id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    console.error('Signin Error:', err);
    res.status(500).json({ message: 'Error in signin' });
  }
}

// Function to create admin user (for testing)
export async function createAdminUser(req, res) {
  try {
    const { name, email, password } = req.body;
    
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const salt = await genSalt(10);
    const hashedPass = await hash(password, salt);

    const adminUser = new User({
      name,
      email,
      password: hashedPass,
      role: 'admin',
      isVerified: true, // Skip email verification for admin
    });

    await adminUser.save();
    
    res.status(201).json({ 
      message: 'Admin user created successfully',
      user: { name, email, role: 'admin' }
    });
  } catch (err) {
    console.error('Create Admin Error:', err);
    res.status(500).json({ message: 'Error creating admin user' });
  }
}

// Get user profile
export async function getUserProfile(req, res) {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isVerified: user.isVerified,
        createdAt: user.createdAt
      }
    });
  } catch (err) {
    console.error('Get Profile Error:', err);
    res.status(500).json({ message: 'Error fetching profile' });
  }
}

// Update user profile
export async function updateUserProfile(req, res) {
  try {
    const { name } = req.body;
    
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Update basic info
    if (name) user.name = name;

    await user.save();

    res.status(200).json({
      message: 'Profile updated successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (err) {
    console.error('Update Profile Error:', err);
    res.status(500).json({ message: 'Error updating profile' });
  }
}
