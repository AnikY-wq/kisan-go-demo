class KYCService {
  constructor() {
    this.mockMode = process.env.KYC_MOCK === 'true';
    this.autoApprove = process.env.KYC_AUTO_APPROVE === 'true';
  }

  async verifyDocument(documentType, documentNumber, documentImage) {
    if (this.mockMode) {
      console.log(`[MOCK KYC] Verifying ${documentType}: ${documentNumber}`);

      if (this.autoApprove) {
        return {
          verified: true,
          confidence: 0.95,
          extractedData: {
            name: 'Mock Name',
            dob: '1990-01-01',
            address: 'Mock Address',
          },
        };
      }

      return {
        verified: false,
        needsManualReview: true,
      };
    }
    throw new Error('KYC service not configured');
  }

  async performFaceMatch(selfieImage, documentImage) {
    if (this.mockMode) {
      console.log('[MOCK KYC] Face matching...');
      return { match: true, confidence: 0.89 };
    }
    throw new Error('KYC service not configured');
  }
}

module.exports = new KYCService();

