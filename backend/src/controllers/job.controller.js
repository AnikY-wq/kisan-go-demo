const Job = require('../models/Job');
const JobApplication = require('../models/JobApplication');
const Config = require('../models/Config');

const getJobs = async (req, res) => {
  try {
    const {
      workType,
      location,
      minWage,
      maxWage,
      page = 1,
      limit = 20,
    } = req.query;

    const query = { status: { $in: ['approved', 'active'] } };

    if (workType) query.workType = workType;
    if (location) query['location.city'] = new RegExp(location, 'i');
    if (minWage || maxWage) {
      query.wage = {};
      if (minWage) query.wage.$gte = Number(minWage);
      if (maxWage) query.wage.$lte = Number(maxWage);
    }

    const skip = (Number(page) - 1) * Number(limit);

    const jobs = await Job.find(query)
      .populate('farmer', 'name phone profilePicture ratings')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit));

    const total = await Job.countDocuments(query);

    res.json({
      success: true,
      data: jobs,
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

const getJobById = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id)
      .populate('farmer', 'name phone profilePicture ratings farmLocation');

    if (!job) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Job not found',
        },
      });
    }

    job.viewCount += 1;
    await job.save();

    res.json({
      success: true,
      data: job,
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

const createJob = async (req, res) => {
  try {
    const {
      title,
      workType,
      description,
      wage,
      wagePeriod,
      startDate,
      duration,
      workersNeeded,
      location,
      requirements,
    } = req.body;

    if (!title || !workType || !wage || !startDate || !location) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Title, work type, wage, start date, and location are required',
        },
      });
    }

    const commissionConfig = await Config.getByKey('COMMISSION_RATES');
    const commissionRate = commissionConfig?.jobPosting || 10;

    const job = new Job({
      title,
      workType,
      description,
      wage: Number(wage),
      wagePeriod: wagePeriod || 'daily',
      startDate: new Date(startDate),
      duration: duration ? Number(duration) : undefined,
      workersNeeded: workersNeeded ? Number(workersNeeded) : 1,
      location,
      farmer: req.user._id,
      status: 'pending',
      commissionRate,
    });

    await job.save();

    res.status(201).json({
      success: true,
      message: 'Job posted successfully. Pending admin approval.',
      data: job,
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

const applyForJob = async (req, res) => {
  try {
    const { coverLetter, availability, expectedWage, experience } = req.body;
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Job not found',
        },
      });
    }

    if (job.workersHired >= job.workersNeeded) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'JOB_POSITIONS_FILLED',
          message: 'All positions for this job have been filled',
        },
      });
    }

    const existingApplication = await JobApplication.findOne({
      job: job._id,
      worker: req.user._id,
    });

    if (existingApplication) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'JOB_ALREADY_APPLIED',
          message: 'You have already applied for this job',
        },
      });
    }

    const application = new JobApplication({
      job: job._id,
      worker: req.user._id,
      coverLetter,
      availability,
      expectedWage,
      experience,
    });

    await application.save();
    job.addApplication(application._id);
    await job.save();

    res.status(201).json({
      success: true,
      message: 'Application submitted successfully',
      data: application,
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

const getJobApplications = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (!job) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Job not found',
        },
      });
    }

    if (job.farmer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: {
          code: 'RBAC_FORBIDDEN',
          message: 'You do not have permission to view these applications',
        },
      });
    }

    const applications = await JobApplication.find({ job: job._id })
      .populate('worker', 'name phone profilePicture skills experience ratings')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: applications,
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

const updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const application = await JobApplication.findById(req.params.applicationId)
      .populate('job');

    if (!application) {
      return res.status(404).json({
        success: false,
        error: {
          code: 'RESOURCE_NOT_FOUND',
          message: 'Application not found',
        },
      });
    }

    if (application.job.farmer.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({
        success: false,
        error: {
          code: 'RBAC_FORBIDDEN',
          message: 'You do not have permission to update this application',
        },
      });
    }

    if (status === 'accepted') {
      application.accept(req.user._id);
      application.job.hireWorker(application.worker);
      await application.job.save();
    } else if (status === 'rejected') {
      application.reject(req.body.reason || 'Not selected', req.user._id);
    }

    await application.save();

    res.json({
      success: true,
      data: application,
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
  getJobs,
  getJobById,
  createJob,
  applyForJob,
  getJobApplications,
  updateApplicationStatus,
};

