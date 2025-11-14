import api from './api';

const authService = {
  sendOTP: (phone) => {
    console.log('[AUTH SERVICE] sendOTP:', { phone });
    return api.post('/auth/send-otp', { phone });
  },

  verifyOTP: (phone, otp, role = 'consumer') => {
    console.log('[AUTH SERVICE] verifyOTP:', { phone, otp, role });
    return api.post('/auth/verify-otp', { phone, otp, role });
  },

  adminLogin: (username, password) => {
    console.log('[AUTH SERVICE] adminLogin called:', { 
      username, 
      hasPassword: !!password,
      passwordLength: password?.length 
    });
    return api.post('/auth/admin/login', { username, password });
  },

  getMe: () => api.get('/users/me'),

  updateProfile: (data) => api.patch('/users/profile', data),

  submitKYC: (formData) => api.upload('/users/kyc', formData),
};

export default authService;

