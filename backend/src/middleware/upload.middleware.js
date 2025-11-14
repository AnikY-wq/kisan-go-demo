const multer = require('multer');
const path = require('path');

const FILE_UPLOAD_LIMITS = {
  productImage: {
    maxSize: 5 * 1024 * 1024, // 5MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/webp'],
    maxFiles: 5,
  },
  profilePicture: {
    maxSize: 2 * 1024 * 1024, // 2MB
    allowedTypes: ['image/jpeg', 'image/png'],
    maxFiles: 1,
  },
  kycDocument: {
    maxSize: 10 * 1024 * 1024, // 10MB
    allowedTypes: ['image/jpeg', 'image/png', 'image/jpg', 'application/pdf'],
    maxFiles: 3,
  },
};

const storage = multer.memoryStorage();

const fileFilter = (allowedTypes) => (req, file, cb) => {
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error(`Invalid file type. Allowed types: ${allowedTypes.join(', ')}`), false);
  }
};

const uploadProductImages = multer({
  storage,
  limits: { fileSize: FILE_UPLOAD_LIMITS.productImage.maxSize },
  fileFilter: fileFilter(FILE_UPLOAD_LIMITS.productImage.allowedTypes),
});

const uploadProfilePicture = multer({
  storage,
  limits: { fileSize: FILE_UPLOAD_LIMITS.profilePicture.maxSize },
  fileFilter: fileFilter(FILE_UPLOAD_LIMITS.profilePicture.allowedTypes),
});

const uploadKYCDocuments = multer({
  storage,
  limits: { fileSize: FILE_UPLOAD_LIMITS.kycDocument.maxSize },
  fileFilter: fileFilter(FILE_UPLOAD_LIMITS.kycDocument.allowedTypes),
});

module.exports = {
  uploadProductImages,
  uploadProfilePicture,
  uploadKYCDocuments,
  FILE_UPLOAD_LIMITS,
};

