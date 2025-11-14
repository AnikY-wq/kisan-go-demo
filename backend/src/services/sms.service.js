class SMSService {
  constructor() {
    this.mockMode = process.env.SMS_MOCK === 'true';
  }

  async sendOTP(phone, otp) {
    if (this.mockMode) {
      console.log(`[MOCK SMS] Sending OTP to ${phone}: ${otp}`);
      return { success: true, messageId: `mock_${Date.now()}` };
    }
    throw new Error('SMS service not configured');
  }

  async sendOrderConfirmation(phone, orderId, amount) {
    if (this.mockMode) {
      console.log(`[MOCK SMS] Order ${orderId} confirmed for ${phone}. Amount: ₹${amount}`);
      return { success: true };
    }
    throw new Error('SMS service not configured');
  }

  async sendJobNotification(phone, jobTitle) {
    if (this.mockMode) {
      console.log(`[MOCK SMS] New job application: ${jobTitle} to ${phone}`);
      return { success: true };
    }
    throw new Error('SMS service not configured');
  }
}

module.exports = new SMSService();

