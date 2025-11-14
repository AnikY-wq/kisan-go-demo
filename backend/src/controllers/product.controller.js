const Product = require('../models/Product');
const cloudinary = require('../config/cloudinary');
const Config = require('../models/Config');

const getProducts = async (req, res) => {
  try {
    const {
      category,
      search,
      sort = 'createdAt',
      minPrice,
      maxPrice,
      page = 1,
      limit = 20,
    } = req.query;

    const query = { isPublished: true };

    if (category) query.category = category;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$text = { $search: search };
    }

    const skip = (Number(page) - 1) * Number(limit);
    const sortObj = sort === 'price' ? { price: 1 } : { [sort]: -1 };

    const products = await Product.find(query)
      .populate('seller', 'name phone profilePicture ratings')
      .sort(sortObj)
      .skip(skip)
      .limit(Number(limit));

    const total = await Product.countDocuments(query);

    res.json({
      success: true,
      data: products,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
        totalItems: total,
        hasNextPage: skip + products.length < total,
        hasPrevPage: Number(page) > 1,
      },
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

const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('seller', 'name phone profilePicture ratings')
      .populate('reviews.user', 'name profilePicture');

    if (!product) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Product not found',
        },
      });
    }

    product.views += 1;
    await product.save();

    res.json({
      success: true,
      data: product,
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

const createProduct = async (req, res) => {
  try {
    const { title, description, category, price, unit, stock, harvestDate, tags } = req.body;
    const files = req.files || [];

    if (!title || !category || !price || !stock) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Title, category, price, and stock are required',
        },
      });
    }

    if (files.length === 0) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'At least one product image is required',
        },
      });
    }

    const uploadPromises = files.map((file) => {
      return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
          { resource_type: 'image', folder: 'products' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result.secure_url);
          }
        ).end(file.buffer);
      });
    });

    const imageUrls = await Promise.all(uploadPromises);

    const commissionConfig = await Config.getByKey('COMMISSION_RATES');
    const commissionRate = commissionConfig?.farmerProductSale || 20;

    const product = new Product({
      title,
      description,
      category,
      price: Number(price),
      unit: unit || 'kg',
      stock: Number(stock),
      imageUrl: imageUrls[0],
      images: imageUrls,
      imageSource: 'cloudinary',
      seller: req.user._id,
      status: 'pending',
      isPublished: false,
      harvestDate: harvestDate ? new Date(harvestDate) : undefined,
      tags: tags ? tags.split(',').map((t) => t.trim()) : [],
      commissionRate,
    });

    await product.save();

    res.status(201).json({
      success: true,
      message: 'Product created successfully. Pending admin approval.',
      data: product,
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

const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Product not found',
        },
      });
    }

    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: {
          code: 'RBAC_FORBIDDEN',
          message: 'You do not have permission to update this product',
        },
      });
    }

    const { title, description, price, stock, harvestDate, tags } = req.body;
    if (title) product.title = title;
    if (description) product.description = description;
    if (price) product.price = Number(price);
    if (stock !== undefined) product.stock = Number(stock);
    if (harvestDate) product.harvestDate = new Date(harvestDate);
    if (tags) product.tags = tags.split(',').map((t) => t.trim());

    await product.save();

    res.json({
      success: true,
      data: product,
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

const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Product not found',
        },
      });
    }

    if (product.seller.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: {
          code: 'RBAC_FORBIDDEN',
          message: 'You do not have permission to delete this product',
        },
      });
    }

    await product.deleteOne();

    res.json({
      success: true,
      message: 'Product deleted successfully',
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
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};

