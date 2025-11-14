class PaymentService {
  constructor() {
    this.mockMode = process.env.PAYMENT_MOCK === 'true';
  }

  async createOrder(amount, currency = 'INR', orderId) {
    if (this.mockMode) {
      console.log(`[MOCK PAYMENT] Creating payment order for ₹${amount}`);
      return {
        paymentOrderId: `mock_order_${Date.now()}`,
        amount,
        currency,
        status: 'created',
      };
    }
    throw new Error('Payment service not configured');
  }

  async verifyPayment(paymentId, orderId, signature) {
    if (this.mockMode) {
      console.log(`[MOCK PAYMENT] Verifying payment ${paymentId}`);
      return { verified: true, status: 'captured' };
    }
    throw new Error('Payment service not configured');
  }

  async refundPayment(paymentId, amount) {
    if (this.mockMode) {
      console.log(`[MOCK PAYMENT] Refunding ₹${amount} for ${paymentId}`);
      return { refundId: `mock_refund_${Date.now()}`, status: 'processed' };
    }
    throw new Error('Payment service not configured');
  }
}

module.exports = new PaymentService();

