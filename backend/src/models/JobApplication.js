const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const jobApplicationSchema = new Schema(
  {
    job: {
      type: Schema.Types.ObjectId,
      ref: 'Job',
      required: true,
      index: true,
    },
    worker: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['pending', 'accepted', 'rejected', 'withdrawn'],
      default: 'pending',
      index: true,
    },
    coverLetter: {
      type: String,
      maxlength: 1000,
    },
    availability: {
      startDate: { type: Date },
      flexible: { type: Boolean, default: true },
    },
    expectedWage: { type: Number },
    experience: { type: String },
    rejectionReason: { type: String },
    respondedAt: { type: Date },
    respondedBy: { type: Schema.Types.ObjectId, ref: 'User' },
  },
  {
    timestamps: true,
  }
);

jobApplicationSchema.index({ job: 1, worker: 1 }, { unique: true });
jobApplicationSchema.index({ job: 1, status: 1 });
jobApplicationSchema.index({ worker: 1, status: 1 });

jobApplicationSchema.methods.accept = function (respondedBy) {
  this.status = 'accepted';
  this.respondedAt = new Date();
  this.respondedBy = respondedBy;
};

jobApplicationSchema.methods.reject = function (reason, respondedBy) {
  this.status = 'rejected';
  this.rejectionReason = reason;
  this.respondedAt = new Date();
  this.respondedBy = respondedBy;
};

module.exports = mongoose.model('JobApplication', jobApplicationSchema);

