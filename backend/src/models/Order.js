const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const orderSchema = new Schema(
  {
    orderId: {
      type: String,
      unique: true,
      required: true,
      uppercase: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    items: [
      {
        product: {
          type: Schema.Types.ObjectId,
          ref: 'Product',
          required: true,
        },
        productSnapshot: {
          title: String,
          imageUrl: String,
          category: String,
        },
        quantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
          min: 0,
        },
        seller: {
          type: Schema.Types.ObjectId,
          ref: 'User',
          required: true,
        },
        commission: {
          rate: { type: Number },
          amount: { type: Number },
        },
      },
    ],
    subtotal: {
      type: Number,
      required: true,
      min: 0,
    },
    deliveryCharge: {
      type: Number,
      required: true,
      min: 0,
    },
    discount: {
      amount: { type: Number, default: 0 },
      code: { type: String },
      description: { type: String },
    },
    total: {
      type: Number,
      required: true,
      min: 0,
    },
    deliveryAddress: {
      name: { type: String, required: true },
      phone: { type: String, required: true },
      addressLine1: { type: String, required: true },
      addressLine2: { type: String },
      city: { type: String, required: true },
      state: { type: String, required: true },
      pincode: { type: String, required: true },
      coordinates: [Number],
    },
    paymentMethod: {
      type: String,
      enum: ['COD', 'WALLET', 'ONLINE'],
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending',
      index: true,
    },
    paymentId: {
      type: String,
    },
    paymentDetails: {
      transactionId: String,
      paymentGateway: String,
      paidAt: Date,
    },
    status: {
      type: String,
      enum: ['pending', 'confirmed', 'out_for_delivery', 'delivered', 'cancelled'],
      default: 'pending',
      index: true,
    },
    statusHistory: [
      {
        status: String,
        timestamp: { type: Date, default: Date.now },
        updatedBy: { type: Schema.Types.ObjectId, ref: 'User' },
        remarks: String,
      },
    ],
    deliverySlot: {
      type: String,
    },
    estimatedDeliveryDate: { type: Date },
    actualDeliveryDate: { type: Date },
    commissions: [
      {
        seller: { type: Schema.Types.ObjectId, ref: 'User' },
        amount: { type: Number },
        status: { type: String, enum: ['pending', 'paid'], default: 'pending' },
      },
    ],
    totalCommission: { type: Number, default: 0 },
    notes: { type: String },
    cancellationReason: { type: String },
    cancelledBy: { type: Schema.Types.ObjectId, ref: 'User' },
    cancelledAt: { type: Date },
  },
  {
    timestamps: true,
  }
);

orderSchema.index({ orderId: 1 });
orderSchema.index({ user: 1, createdAt: -1 });
orderSchema.index({ status: 1, createdAt: -1 });
orderSchema.index({ 'items.seller': 1 });

orderSchema.pre('save', async function (next) {
  // Only generate orderId if it doesn't exist and this is a new document
  if (!this.orderId && this.isNew) {
    const timestamp = Date.now().toString(36).toUpperCase();
    const random = Math.random().toString(36).substr(2, 5).toUpperCase();
    this.orderId = `KG${timestamp}${random}`;
  }
  next();
});

orderSchema.methods.updateStatus = function (newStatus, updatedBy, remarks) {
  this.status = newStatus;
  this.statusHistory.push({
    status: newStatus,
    updatedBy,
    remarks,
  });

  if (newStatus === 'delivered') {
    this.actualDeliveryDate = new Date();
    this.paymentStatus = 'completed';
  }
};

orderSchema.methods.calculateCommissions = function () {
  let totalCommission = 0;
  this.items.forEach((item) => {
    if (item.commission && item.commission.amount) {
      totalCommission += item.commission.amount * item.quantity;
    }
  });
  this.totalCommission = totalCommission;
};

orderSchema.statics.getUserStats = async function (userId) {
  const stats = await this.aggregate([
    { $match: { user: userId } },
    {
      $group: {
        _id: null,
        totalOrders: { $sum: 1 },
        totalSpent: { $sum: '$total' },
        completedOrders: {
          $sum: { $cond: [{ $eq: ['$status', 'delivered'] }, 1, 0] },
        },
      },
    },
  ]);
  return stats[0] || { totalOrders: 0, totalSpent: 0, completedOrders: 0 };
};

module.exports = mongoose.model('Order', orderSchema);

