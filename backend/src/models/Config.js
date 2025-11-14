const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const configSchema = new Schema(
  {
    key: {
      type: String,
      unique: true,
      required: true,
      uppercase: true,
      trim: true,
      index: true,
    },
    value: {
      type: Schema.Types.Mixed,
      required: true,
    },
    description: {
      type: String,
      maxlength: 500,
    },
    category: {
      type: String,
      enum: ['products', 'orders', 'platform', 'jobs', 'wallet', 'kyc', 'notifications', 'general'],
      required: true,
      index: true,
    },
    dataType: {
      type: String,
      enum: ['string', 'number', 'boolean', 'array', 'object'],
      required: true,
    },
    isEditable: {
      type: Boolean,
      default: true,
    },
    isPublic: {
      type: Boolean,
      default: false,
    },
    validationRules: {
      min: { type: Number },
      max: { type: Number },
      pattern: { type: String },
      enum: [{ type: String }],
    },
    updatedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
    version: {
      type: Number,
      default: 1,
    },
    history: [
      {
        value: Schema.Types.Mixed,
        updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
        updatedAt: { type: Date, default: Date.now },
      },
    ],
  },
  {
    timestamps: true,
  }
);

configSchema.index({ key: 1 });
configSchema.index({ category: 1 });

configSchema.pre('save', function (next) {
  if (this.isModified('value')) {
    this.history.push({
      value: this.value,
      updatedBy: this.updatedBy,
      updatedAt: new Date(),
    });
    this.version += 1;
  }
  next();
});

configSchema.statics.getByKey = async function (key) {
  const config = await this.findOne({ key: key.toUpperCase() });
  return config ? config.value : null;
};

configSchema.statics.setByKey = async function (key, value, updatedBy) {
  const config = await this.findOne({ key: key.toUpperCase() });
  if (config) {
    config.value = value;
    config.updatedBy = updatedBy;
    await config.save();
    return config;
  }
  return null;
};

configSchema.statics.getPublicConfigs = function () {
  return this.find({ isPublic: true }).select('key value description category');
};

module.exports = mongoose.model('Config', configSchema);

