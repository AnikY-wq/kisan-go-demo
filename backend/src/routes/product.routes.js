const express = require('express');
const router = express.Router();
const {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/product.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { checkRole, checkKYCStatus } = require('../middleware/rbac.middleware');
const { uploadProductImages } = require('../middleware/upload.middleware');

router.get('/', getProducts);
router.get('/:id', getProductById);
router.post(
  '/',
  authenticate,
  checkRole('farmer'),
  checkKYCStatus,
  uploadProductImages.array('images', 5),
  createProduct
);
router.patch('/:id', authenticate, updateProduct);
router.delete('/:id', authenticate, deleteProduct);

module.exports = router;

