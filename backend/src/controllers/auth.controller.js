const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const jwtConfig = require('../config/jwt');
const smsService = require('../services/sms.service');
const { generateOTP } = require('../utils/helpers');

// Store OTPs in memory (in production, use Redis)
const otpStore = new Map();

const sendOTP = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone || !/^[+]?[0-9]{10,15}$/.test(phone)) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Valid phone number is required',
        },
      });
    }

    const otp = generateOTP();
    otpStore.set(phone, { otp, expiresAt: Date.now() + 10 * 60 * 1000 }); // 10 minutes

    await smsService.sendOTP(phone, otp);

    res.json({
      success: true,
      message: 'OTP sent successfully',
      ...(process.env.OTP_MOCK === 'true' && { mockOTP: otp }),
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: error.message,
      },
    });
  }
};

const verifyOTP = async (req, res) => {
  try {
    const { phone, otp, role = 'consumer' } = req.body;

    if (!phone || !otp) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Phone and OTP are required',
        },
      });
    }

    const storedOTP = otpStore.get(phone);

    if (!storedOTP || storedOTP.expiresAt < Date.now()) {
      otpStore.delete(phone);
      return res.status(400).json({
        success: false,
        error: {
          code: 'AUTH_INVALID_OTP',
          message: 'Invalid or expired OTP',
        },
      });
    }

    if (storedOTP.otp !== otp) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'AUTH_INVALID_OTP',
          message: 'Invalid OTP',
        },
      });
    }

    otpStore.delete(phone);

    let user = await User.findOne({ phone });

    if (!user) {
      user = new User({
        phone,
        role,
      });
      await user.save();
    } else {
      user.lastLogin = new Date();
      await user.save();
    }

    const token = jwt.sign({ userId: user._id }, jwtConfig.secret, {
      expiresIn: jwtConfig.expiry,
    });

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        phone: user.phone,
        name: user.name,
        email: user.email,
        role: user.role,
        kycStatus: user.kycStatus,
        kycVerified: user.kycVerified,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: error.message,
      },
    });
  }
};

const adminLogin = async (req, res) => {
  try {
    console.log('[ADMIN LOGIN] Request received:', { 
      username: req.body.username, 
      hasPassword: !!req.body.password,
      body: req.body 
    });

    const { username, password } = req.body;

    if (!username || !password) {
      console.log('[ADMIN LOGIN] Missing credentials');
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Username and password are required',
        },
      });
    }

    // Check if username matches ADMIN_USERNAME from env, or find by phone/email
    const adminUsername = process.env.ADMIN_USERNAME || 'admin';
    console.log('[ADMIN LOGIN] Looking for admin:', { 
      providedUsername: username, 
      expectedUsername: adminUsername,
      match: username === adminUsername 
    });

    let user;

    if (username === adminUsername) {
      // If username matches ADMIN_USERNAME, find admin by role
      console.log('[ADMIN LOGIN] Username matches ADMIN_USERNAME, finding by role');
      user = await User.findOne({ role: 'admin' }).select('+password');
      console.log('[ADMIN LOGIN] Admin found by role:', { 
        found: !!user, 
        userId: user?._id,
        hasPassword: !!user?.password 
      });
    } else {
      // Otherwise, find by phone or email
      console.log('[ADMIN LOGIN] Username does not match, finding by phone/email');
      user = await User.findOne({
        $or: [{ phone: username }, { email: username }],
        role: 'admin',
      }).select('+password');
      console.log('[ADMIN LOGIN] Admin found by phone/email:', { 
        found: !!user, 
        userId: user?._id,
        hasPassword: !!user?.password 
      });
    }

    if (!user) {
      console.log('[ADMIN LOGIN] Admin user not found');
      return res.status(401).json({
        success: false,
        error: {
          code: 'AUTH_INVALID_CREDENTIALS',
          message: 'Invalid credentials',
        },
      });
    }

    // Check if password matches (stored as bcrypt hash)
    console.log('[ADMIN LOGIN] Comparing password...');
    const isPasswordValid = await bcrypt.compare(password, user.password || '');
    console.log('[ADMIN LOGIN] Password comparison result:', { 
      isValid: isPasswordValid,
      hasStoredPassword: !!user.password,
      passwordLength: user.password?.length 
    });

    if (!isPasswordValid) {
      console.log('[ADMIN LOGIN] Password validation failed');
      return res.status(401).json({
        success: false,
        error: {
          code: 'AUTH_INVALID_CREDENTIALS',
          message: 'Invalid credentials',
        },
      });
    }

    console.log('[ADMIN LOGIN] Password validated, generating token');
    user.lastLogin = new Date();
    await user.save();

    const token = jwt.sign({ userId: user._id }, jwtConfig.secret, {
      expiresIn: jwtConfig.expiry,
    });

    console.log('[ADMIN LOGIN] Login successful:', { userId: user._id, role: user.role });

    res.json({
      success: true,
      token,
      admin: {
        id: user._id,
        phone: user.phone,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error('[ADMIN LOGIN] Error:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'INTERNAL_SERVER_ERROR',
        message: error.message,
      },
    });
  }
};

module.exports = {
  sendOTP,
  verifyOTP,
  adminLogin,
};

