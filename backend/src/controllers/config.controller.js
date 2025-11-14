const Config = require('../models/Config');

const getConfig = async (req, res) => {
  try {
    const publicConfigs = await Config.getPublicConfigs();
    const configMap = {};

    publicConfigs.forEach((config) => {
      configMap[config.key] = config.value;
    });

    res.json({
      success: true,
      data: configMap,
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

const updateConfig = async (req, res) => {
  try {
    const { key, value } = req.body;

    if (!key || value === undefined) {
      return res.status(400).json({
        success: false,
        error: {
          code: 'VALIDATION_ERROR',
          message: 'Key and value are required',
        },
      });
    }

    let config = await Config.findOne({ key: key.toUpperCase() });

    if (config) {
      config.value = value;
      config.updatedBy = req.user._id;
      await config.save();
    } else {
      config = new Config({
        key: key.toUpperCase(),
        value,
        category: 'general',
        dataType: typeof value === 'object' ? (Array.isArray(value) ? 'array' : 'object') : typeof value,
        updatedBy: req.user._id,
      });
      await config.save();
    }

    res.json({
      success: true,
      data: config,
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
  getConfig,
  updateConfig,
};

