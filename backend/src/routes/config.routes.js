const express = require('express');
const router = express.Router();
const { getConfig, updateConfig } = require('../controllers/config.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { checkRole } = require('../middleware/rbac.middleware');

router.get('/', getConfig);
router.patch('/', authenticate, checkRole('admin'), updateConfig);

module.exports = router;

