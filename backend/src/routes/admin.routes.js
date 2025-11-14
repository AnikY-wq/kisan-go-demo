const express = require('express');
const router = express.Router();
const {
  getDashboard,
  getKYCList,
  updateKYCStatus,
  approveProduct,
  rejectProduct,
  updateOrderStatus,
  getReports,
} = require('../controllers/admin.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { checkRole } = require('../middleware/rbac.middleware');

router.use(authenticate);
router.use(checkRole('admin'));

router.get('/dashboard', getDashboard);
router.get('/kyc', getKYCList);
router.patch('/kyc/:id', updateKYCStatus);
router.patch('/products/:id/approve', approveProduct);
router.patch('/products/:id/reject', rejectProduct);
router.patch('/orders/:id/status', updateOrderStatus);
router.get('/reports', getReports);

module.exports = router;

