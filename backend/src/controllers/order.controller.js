const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');
const Config = require('../models/Config');
const WalletTransaction = require('../models/WalletTransaction');
const paymentService = require('../services/payment.service');

const createOrder = async (req, res) => {
  try {
    const { items, deliveryAddress, paymentMethod, deliverySlot } = req.body;

    if (!items || items.length === 0 || !deliveryAddress || !paymentMethod) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Items, delivery address, and payment method are required',
        },
      });
    }

    const deliveryConfig = await Config.getByKey('DELIVERY_CONFIG');
    const minCharge = deliveryConfig?.minimumCharge || 40;
    const freeDeliveryAbove = deliveryConfig?.freeDeliveryAbove || 500;

    let subtotal = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findById(item.productId);
      if (!product || !product.isPublished) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'PRODUCT_NOT_PUBLISHED',
            message: `Product ${item.productId} is not available`,
          },
        });
      }

      if (product.stock < item.quantity) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'INSUFFICIENT_STOCK',
            message: `Insufficient stock for ${product.title}`,
          },
        });
      }

      const itemTotal = product.price * item.quantity;
      subtotal += itemTotal;

      const commissionAmount = (itemTotal * product.commissionRate) / 100;

      orderItems.push({
        product: product._id,
        productSnapshot: {
          title: product.title,
          imageUrl: product.imageUrl,
          category: product.category,
        },
        quantity: item.quantity,
        price: product.price,
        seller: product.seller,
        commission: {
          rate: product.commissionRate,
          amount: commissionAmount,
        },
      });

      product.decrementStock(item.quantity);
      await product.save();
    }

    const deliveryCharge = subtotal >= freeDeliveryAbove ? 0 : minCharge;
    const total = subtotal + deliveryCharge;

    if (paymentMethod === 'WALLET') {
      const user = await User.findById(req.user._id);
      if (user.walletBalance < total) {
        return res.status(400).json({
          success: false,
          error: {
            code: 'INSUFFICIENT_BALANCE',
            message: 'Insufficient wallet balance',
          },
        });
      }

      user.walletBalance -= total;
      await user.save();

      await WalletTransaction.create({
        user: user._id,
        type: 'debit',
        amount: total,
        balanceBefore: user.walletBalance + total,
        balanceAfter: user.walletBalance,
        transactionType: 'order_payment',
        description: `Payment for order`,
        status: 'completed',
      });
    }

    if (paymentMethod === 'ONLINE') {
      const paymentOrder = await paymentService.createOrder(total, 'INR');
      // In real implementation, return payment order details
    }

    const order = new Order({
      user: req.user._id,
      items: orderItems,
      subtotal,
      deliveryCharge,
      total,
      deliveryAddress,
      paymentMethod,
      deliverySlot,
      status: paymentMethod === 'COD' ? 'pending' : 'confirmed',
      paymentStatus: paymentMethod === 'COD' ? 'pending' : 'completed',
    });

    order.calculateCommissions();
    await order.save();

    res.status(201).json({
      success: true,
      message: 'Order created successfully',
      data: order,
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

const getMyOrders = async (req, res) => {
  try {
    const { page = 1, limit = 15 } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const orders = await Order.find({ user: req.user._id })
      .populate('items.product', 'title imageUrl')
      .populate('items.seller', 'name')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Order.countDocuments({ user: req.user._id });

    res.json({
      success: true,
      data: orders,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        totalPages: Math.ceil(total / Number(limit)),
        totalItems: total,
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

const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('items.product', 'title imageUrl category')
      .populate('items.seller', 'name phone')
      .populate('user', 'name phone');

    if (!order) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Order not found',
        },
      });
    }

    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: {
          code: 'RBAC_FORBIDDEN',
          message: 'You do not have permission to view this order',
        },
      });
    }

    res.json({
      success: true,
      data: order,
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
  createOrder,
  getMyOrders,
  getOrderById,
};

