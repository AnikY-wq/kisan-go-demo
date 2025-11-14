const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const jobSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Job title is required'],
      trim: true,
      maxlength: 200,
    },
    workType: {
      type: String,
      required: [true, 'Work type is required'],
      index: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    farmer: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    wage: {
      type: Number,
      required: [true, 'Wage is required'],
      min: 0,
    },
    wagePeriod: {
      type: String,
      enum: ['hourly', 'daily', 'weekly', 'monthly'],
      default: 'daily',
    },
    startDate: {
      type: Date,
      required: [true, 'Start date is required'],
      index: true,
    },
    endDate: { type: Date },
    duration: {
      type: Number,
      min: 1,
    },
    workersNeeded: {
      type: Number,
      default: 1,
      min: 1,
    },
    workersHired: {
      type: Number,
      default: 0,
    },
    location: {
      address: { type: String, required: true },
      city: { type: String, required: true, index: true },
      state: { type: String, required: true },
      pincode: { type: String },
      coordinates: [Number],
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'active', 'in_progress', 'completed', 'cancelled'],
      default: 'pending',
      index: true,
    },
    applications: [
      {
        type: Schema.Types.ObjectId,
        ref: 'JobApplication',
      },
    ],
    selectedWorkers: [
      {
        worker: { type: Schema.Types.ObjectId, ref: 'User' },
        hiredAt: { type: Date, default: Date.now },
        completedAt: { type: Date },
        rating: { type: Number, min: 1, max: 5 },
        review: { type: String, maxlength: 500 },
        paymentStatus: {
          type: String,
          enum: ['pending', 'paid'],
          default: 'pending',
        },
      },
    ],
    requirements: {
      skills: [{ type: String }],
      experience: { type: Number },
      equipment: [{ type: String }],
    },
    commissionRate: {
      type: Number,
      min: 0,
      max: 100,
      default: 10,
    },
    commissionAmount: { type: Number },
    isPaid: { type: Boolean, default: false },
    adminRemarks: { type: String },
    rejectionReason: { type: String },
    viewCount: { type: Number, default: 0 },
  },
  {
    timestamps: true,
  }
);

jobSchema.index({ farmer: 1, status: 1 });
jobSchema.index({ workType: 1, status: 1 });
jobSchema.index({ 'location.city': 1, status: 1 });
jobSchema.index({ startDate: 1, status: 1 });

jobSchema.virtual('isFull').get(function () {
  return this.workersHired >= this.workersNeeded;
});

jobSchema.methods.addApplication = function (applicationId) {
  if (!this.applications.includes(applicationId)) {
    this.applications.push(applicationId);
  }
};

jobSchema.methods.hireWorker = function (workerId) {
  if (this.workersHired < this.workersNeeded) {
    this.selectedWorkers.push({ worker: workerId });
    this.workersHired += 1;
    return true;
  }
  return false;
};

module.exports = mongoose.model('Job', jobSchema);

