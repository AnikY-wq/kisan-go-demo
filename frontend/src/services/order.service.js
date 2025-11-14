import api from './api';

const orderService = {
  createOrder: (data) => api.post('/orders', data),

  getMyOrders: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return api.get(`/orders/my${queryString ? `?${queryString}` : ''}`);
  },

  getOrderById: (id) => api.get(`/orders/${id}`),
};

export default orderService;

