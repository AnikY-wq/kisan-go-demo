import api from './api';

const productService = {
  getProducts: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return api.get(`/products${queryString ? `?${queryString}` : ''}`);
  },

  getProductById: (id) => api.get(`/products/${id}`),

  createProduct: (formData) => api.upload('/products', formData),

  updateProduct: (id, data) => api.patch(`/products/${id}`, data),

  deleteProduct: (id) => api.delete(`/products/${id}`),
};

export default productService;

