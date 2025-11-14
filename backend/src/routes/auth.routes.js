const express = require('express');
const router = express.Router();
const { sendOTP, verifyOTP, adminLogin } = require('../controllers/auth.controller');
const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,
  message: {
    success: false,
    error: {
      code: 'RATE_LIMIT_EXCEEDED',
      message: 'Too many requests. Please try again later.',
    },
  },
});

router.post('/send-otp', authLimiter, sendOTP);
router.post('/verify-otp', verifyOTP);
router.post('/admin/login', adminLogin);

module.exports = router;

