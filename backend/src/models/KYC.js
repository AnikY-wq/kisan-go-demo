const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const kycSchema = new Schema(
  {
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
      index: true,
    },
    documentType: {
      type: String,
      enum: ['aadhar', 'pan', 'passport', 'driving_license'],
      required: [true, 'Document type is required'],
    },
    documentNumber: {
      type: String,
      required: [true, 'Document number is required'],
      trim: true,
      uppercase: true,
    },
    documentImages: [
      {
        type: String,
        required: true,
      },
    ],
    selfieImage: {
      type: String,
    },
    status: {
      type: String,
      enum: ['pending', 'under_review', 'approved', 'rejected', 'resubmission_required'],
      default: 'pending',
      index: true,
    },
    verificationData: {
      type: Schema.Types.Mixed,
    },
    extractedInfo: {
      name: { type: String },
      dob: { type: Date },
      address: { type: String },
      faceMatchScore: { type: Number },
    },
    adminRemarks: {
      type: String,
      maxlength: 1000,
    },
    resubmissionNotes: {
      type: String,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
      index: true,
    },
    reviewedAt: {
      type: Date,
    },
    reviewedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    verificationMethod: {
      type: String,
      enum: ['manual', 'auto', 'hybrid'],
      default: 'manual',
    },
    attemptCount: {
      type: Number,
      default: 1,
    },
    expiryDate: { type: Date },
  },
  {
    timestamps: true,
  }
);

kycSchema.index({ user: 1 });
kycSchema.index({ status: 1, submittedAt: -1 });

kycSchema.methods.approve = function (reviewerId, remarks) {
  this.status = 'approved';
  this.reviewedAt = new Date();
  this.reviewedBy = reviewerId;
  this.adminRemarks = remarks;
};

kycSchema.methods.reject = function (reviewerId, remarks) {
  this.status = 'rejected';
  this.reviewedAt = new Date();
  this.reviewedBy = reviewerId;
  this.adminRemarks = remarks;
};

module.exports = mongoose.model('KYC', kycSchema);

