class EmailService {
  constructor() {
    this.mockMode = process.env.EMAIL_MOCK === 'true';
  }

  async sendWelcomeEmail(email, userName) {
    if (this.mockMode) {
      console.log(`[MOCK EMAIL] Welcome email sent to ${email}`);
      return { success: true };
    }
    throw new Error('Email service not configured');
  }

  async sendOrderInvoice(email, orderDetails) {
    if (this.mockMode) {
      console.log(`[MOCK EMAIL] Invoice sent to ${email} for order ${orderDetails.orderId}`);
      return { success: true };
    }
    throw new Error('Email service not configured');
  }

  async sendKYCStatusUpdate(email, status) {
    if (this.mockMode) {
      console.log(`[MOCK EMAIL] KYC ${status} notification sent to ${email}`);
      return { success: true };
    }
    throw new Error('Email service not configured');
  }
}

module.exports = new EmailService();

