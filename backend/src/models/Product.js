const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const productSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, 'Product title is required'],
      trim: true,
      maxlength: 200,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 2000,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      index: true,
    },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: 0,
    },
    unit: {
      type: String,
      default: 'kg',
      enum: ['kg', 'gram', 'liter', 'ml', 'piece', 'dozen', 'bundle'],
    },
    stock: {
      type: Number,
      required: [true, 'Stock is required'],
      min: 0,
      default: 0,
    },
    imageUrl: {
      type: String,
      required: [true, 'At least one product image is required'],
    },
    images: [{ type: String }],
    imageSource: {
      type: String,
      enum: ['cloudinary', 'unsplash', 'pexels', 'other'],
      default: 'cloudinary',
    },
    seller: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true,
    },
    status: {
      type: String,
      enum: ['pending', 'approved', 'rejected', 'published', 'unpublished'],
      default: 'pending',
      index: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
      index: true,
    },
    harvestDate: {
      type: Date,
    },
    commissionRate: {
      type: Number,
      min: 0,
      max: 100,
      default: 20,
    },
    ratings: {
      average: { type: Number, default: 0, min: 0, max: 5 },
      count: { type: Number, default: 0 },
    },
    reviews: [
      {
        user: { type: Schema.Types.ObjectId, ref: 'User' },
        rating: { type: Number, min: 1, max: 5 },
        comment: { type: String, maxlength: 500 },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    reviewsCount: { type: Number, default: 0 },
    soldCount: { type: Number, default: 0 },
    views: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    tags: [{ type: String }],
  },
  {
    timestamps: true,
  }
);

productSchema.index({ category: 1, isPublished: 1 });
productSchema.index({ seller: 1, status: 1 });
productSchema.index({ title: 'text', description: 'text', tags: 'text' });
productSchema.index({ price: 1 });
productSchema.index({ 'ratings.average': -1 });

productSchema.virtual('commissionAmount').get(function () {
  return (this.price * this.commissionRate) / 100;
});

productSchema.methods.isInStock = function () {
  return this.stock > 0;
};

productSchema.methods.decrementStock = function (quantity) {
  if (this.stock >= quantity) {
    this.stock -= quantity;
    this.soldCount += quantity;
    return true;
  }
  return false;
};

productSchema.methods.addReview = function (userId, rating, comment) {
  this.reviews.push({ user: userId, rating, comment });
  this.reviewsCount = this.reviews.length;
  const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
  this.ratings.average = totalRating / this.reviews.length;
  this.ratings.count = this.reviews.length;
};

module.exports = mongoose.model('Product', productSchema);

