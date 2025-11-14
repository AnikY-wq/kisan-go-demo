module.exports = {
  secret: process.env.JWT_SECRET || 'your_super_secret_jwt_key_here',
  expiry: process.env.JWT_EXPIRY || '7d',
};

