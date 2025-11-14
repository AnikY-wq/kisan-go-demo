const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userSchema = new Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^[+]?[0-9]{10,15}$/,
    },
    name: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: /^\S+@\S+\.\S+$/,
    },
    password: {
      type: String,
      select: false, // Don't include password in queries by default
    },
    role: {
      type: String,
      enum: ['consumer', 'farmer', 'worker', 'admin'],
      default: 'consumer',
      index: true,
    },
    kycStatus: {
      type: String,
      enum: ['not_started', 'pending', 'approved', 'rejected'],
      default: 'not_started',
      index: true,
    },
    kycVerified: {
      type: Boolean,
      default: false,
    },
    kycData: {
      type: Schema.Types.ObjectId,
      ref: 'KYC',
    },
    walletBalance: {
      type: Number,
      default: 0,
      min: 0,
    },
    referralCode: {
      type: String,
      unique: true,
      sparse: true,
    },
    referredBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    profilePicture: {
      type: String,
    },
    skills: [{ type: String }],
    experience: { type: Number },
    farmLocation: {
      address: String,
      city: String,
      state: String,
      pincode: String,
      coordinates: [Number],
    },
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    lastLogin: { type: Date },
  },
  {
    timestamps: true,
  }
);

userSchema.index({ phone: 1 });
userSchema.index({ role: 1, kycVerified: 1 });
userSchema.index({ referralCode: 1 });

userSchema.virtual('displayName').get(function () {
  return this.name || this.phone;
});

userSchema.methods.canSellProducts = function () {
  return this.role === 'farmer' && this.kycVerified;
};

userSchema.methods.canPostJobs = function () {
  return this.role === 'farmer' && this.kycVerified;
};

userSchema.methods.canApplyForJobs = function () {
  return this.role === 'worker' && this.kycVerified;
};

module.exports = mongoose.model('User', userSchema);

