const express = require('express');
const router = express.Router();
const { getMe, updateProfile, submitKYC } = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { uploadKYCDocuments } = require('../middleware/upload.middleware');

router.get('/me', authenticate, getMe);
router.patch('/profile', authenticate, updateProfile);
router.post('/kyc', authenticate, uploadKYCDocuments.array('documents', 3), submitKYC);

module.exports = router;

