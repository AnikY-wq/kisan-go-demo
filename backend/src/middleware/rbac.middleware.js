const checkRole = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: {
          code: 'AUTH_UNAUTHORIZED',
          message: 'You are not authorized to perform this action',
        },
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: {
          code: 'RBAC_FORBIDDEN',
          message: 'You do not have permission to access this resource',
        },
      });
    }

    next();
  };
};

const checkKYCStatus = (req, res, next) => {
  if (!req.user.kycVerified) {
    return res.status(403).json({
      success: false,
      error: {
        code: 'KYC_NOT_VERIFIED',
        message: 'KYC verification required to perform this action',
        kycStatus: req.user.kycStatus,
      },
    });
  }
  next();
};

module.exports = { checkRole, checkKYCStatus };

