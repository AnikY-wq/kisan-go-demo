import api from './api';

const adminService = {
  getDashboard: () => api.get('/admin/dashboard'),

  getKYCList: (status = 'pending') => api.get(`/admin/kyc?status=${status}`),

  updateKYCStatus: (id, data) => api.patch(`/admin/kyc/${id}`, data),

  approveProduct: (id) => api.patch(`/admin/products/${id}/approve`),

  rejectProduct: (id, reason) => api.patch(`/admin/products/${id}/reject`, { reason }),

  updateOrderStatus: (id, data) => api.patch(`/admin/orders/${id}/status`, data),

  getReports: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return api.get(`/admin/reports${queryString ? `?${queryString}` : ''}`);
  },
};

export default adminService;

