const express = require('express');
const router = express.Router();
const {
  getJobs,
  getJobById,
  createJob,
  applyForJob,
  getJobApplications,
  updateApplicationStatus,
} = require('../controllers/job.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { checkRole, checkKYCStatus } = require('../middleware/rbac.middleware');

router.get('/', getJobs);
router.get('/:id', getJobById);
router.post('/', authenticate, checkRole('farmer'), checkKYCStatus, createJob);
router.post('/:id/apply', authenticate, checkRole('worker'), checkKYCStatus, applyForJob);
router.get('/:id/applications', authenticate, getJobApplications);
router.patch('/:id/applications/:applicationId', authenticate, updateApplicationStatus);

module.exports = router;

