const generateOTP = () => {
  if (process.env.OTP_MOCK === 'true') {
    return process.env.OTP_DEFAULT || '1234';
  }
  return Math.floor(1000 + Math.random() * 9000).toString();
};

const generateReferralCode = (userId) => {
  const prefix = 'KG';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substr(2, 4).toUpperCase();
  return `${prefix}${timestamp}${random}`;
};

module.exports = {
  generateOTP,
  generateReferralCode,
};

