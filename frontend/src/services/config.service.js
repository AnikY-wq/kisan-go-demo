import api from './api';

const configService = {
  getConfig: () => api.get('/config'),

  updateConfig: (data) => api.patch('/config', data),
};

export default configService;

