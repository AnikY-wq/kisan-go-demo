const User = require('../models/User');
const KYC = require('../models/KYC');
const cloudinary = require('../config/cloudinary');
const { uploadKYCDocuments } = require('../middleware/upload.middleware');

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select('-__v')
      .populate('kycData', 'status adminRemarks');

    res.json({
      success: true,
      data: user,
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

const updateProfile = async (req, res) => {
  try {
    const { name, email, skills, experience, farmLocation } = req.body;
    const user = await User.findById(req.user._id);

    if (name) user.name = name;
    if (email) user.email = email;
    if (skills && Array.isArray(skills)) user.skills = skills;
    if (experience) user.experience = experience;
    if (farmLocation) user.farmLocation = farmLocation;

    await user.save();

    res.json({
      success: true,
      data: user,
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

const submitKYC = async (req, res) => {
  try {
    const { documentType, documentNumber } = req.body;
    const files = req.files || [];

    if (!documentType || !documentNumber || files.length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Document type, number, and images are required',
        },
      });
    }

    const uploadPromises = files.map((file) => {
      return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { resource_type: 'auto', folder: 'kyc' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result.secure_url);
          }
        ).end(file.buffer);
      });
    });

    const documentImages = await Promise.all(uploadPromises);

    let kyc = await KYC.findOne({ user: req.user._id });
    if (kyc) {
      kyc.documentType = documentType;
      kyc.documentNumber = documentNumber;
      kyc.documentImages = documentImages;
      kyc.status = 'pending';
      kyc.attemptCount += 1;
    } else {
      kyc = new KYC({
        user: req.user._id,
        documentType,
        documentNumber,
        documentImages,
      });
    }

    await kyc.save();

    const user = await User.findById(req.user._id);
    user.kycStatus = 'pending';
    user.kycData = kyc._id;
    await user.save();

    res.json({
      success: true,
      message: 'KYC submitted successfully',
      data: kyc,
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

module.exports = {
  getMe,
  updateProfile,
  submitKYC,
};

