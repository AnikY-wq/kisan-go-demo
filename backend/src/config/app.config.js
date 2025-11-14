module.exports = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  supportWhatsApp: process.env.SUPPORT_WHATSAPP || '+919876543210',
  supportEmail: process.env.SUPPORT_EMAIL || 'support@kisango.com',
};

