const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  if (err.name === 'ValidationError') {
    return res.status(400).json({
      success: false,
      error: {
        code: 'VALIDATION_ERROR',
        message: 'Validation failed',
        details: err.message,
      },
    });
  }

  if (err.name === 'CastError') {
    return res.status(400).json({
      success: false,
      error: {
        code: 'INVALID_INPUT',
        message: 'Invalid input data',
      },
    });
  }

  if (err.code === 11000) {
    return res.status(400).json({
      success: false,
      error: {
        code: 'RESOURCE_ALREADY_EXISTS',
        message: 'Resource already exists',
      },
    });
  }

  res.status(err.status || 500).json({
    success: false,
    error: {
      code: err.code || 'INTERNAL_SERVER_ERROR',
      message: err.message || 'Internal server error. Please try again later.',
    },
  });
};

module.exports = errorHandler;

