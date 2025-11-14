const User = require('../models/User');
const Product = require('../models/Product');
const Order = require('../models/Order');
const Job = require('../models/Job');
const KYC = require('../models/KYC');

const getDashboard = async (req, res) => {
  try {
    const [
      totalUsers,
      totalProducts,
      totalOrders,
      totalJobs,
      pendingKYC,
      pendingProducts,
      totalRevenue,
      recentOrders,
    ] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
      Job.countDocuments(),
      KYC.countDocuments({ status: 'pending' }),
      Product.countDocuments({ status: 'pending' }),
      Order.aggregate([
        { $match: { status: 'delivered' } },
        { $group: { _id: null, total: { $sum: '$total' } } },
      ]),
      Order.find().sort({ createdAt: -1 }).limit(10).populate('user', 'name phone'),
    ]);

    res.json({
      success: true,
      data: {
        metrics: {
          totalUsers,
          totalProducts,
          totalOrders,
          totalJobs,
          pendingKYC,
          pendingProducts,
          totalRevenue: totalRevenue[0]?.total || 0,
        },
        recentOrders,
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

const getKYCList = async (req, res) => {
  try {
    const { status = 'pending' } = req.query;
    const kycList = await KYC.find({ status })
      .populate('user', 'name phone email role')
      .sort({ submittedAt: -1 });

    res.json({
      success: true,
      data: kycList,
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

const updateKYCStatus = async (req, res) => {
  try {
    const { status, remarks } = req.body;
    const kyc = await KYC.findById(req.params.id).populate('user');

    if (!kyc) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'KYC not found',
        },
      });
    }

    if (status === 'approved') {
      kyc.approve(req.user._id, remarks);
      kyc.user.kycStatus = 'approved';
      kyc.user.kycVerified = true;
    } else if (status === 'rejected') {
      kyc.reject(req.user._id, remarks);
      kyc.user.kycStatus = 'rejected';
      kyc.user.kycVerified = false;
    }

    await kyc.save();
    await kyc.user.save();

    res.json({
      success: true,
      message: `KYC ${status} successfully`,
      data: kyc,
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

const approveProduct = async (req, res) => {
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

    product.status = 'approved';
    product.isPublished = true;
    await product.save();

    res.json({
      success: true,
      message: 'Product approved successfully',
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

const rejectProduct = async (req, res) => {
  try {
    const { reason } = req.body;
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

    product.status = 'rejected';
    product.isPublished = false;
    await product.save();

    res.json({
      success: true,
      message: 'Product rejected',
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

const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Order not found',
        },
      });
    }

    order.updateStatus(status, req.user._id, req.body.remarks);
    await order.save();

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

const getReports = async (req, res) => {
  try {
    const { type, startDate, endDate } = req.query;
    // Simplified reports - can be expanded
    res.json({
      success: true,
      data: {
        type,
        message: 'Reports feature - to be implemented',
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

module.exports = {
  getDashboard,
  getKYCList,
  updateKYCStatus,
  approveProduct,
  rejectProduct,
  updateOrderStatus,
  getReports,
};

