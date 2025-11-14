import api from './api';

const jobService = {
  getJobs: (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return api.get(`/jobs${queryString ? `?${queryString}` : ''}`);
  },

  getJobById: (id) => api.get(`/jobs/${id}`),

  createJob: (data) => api.post('/jobs', data),

  applyForJob: (id, data) => api.post(`/jobs/${id}/apply`, data),

  getJobApplications: (id) => api.get(`/jobs/${id}/applications`),

  updateApplicationStatus: (jobId, applicationId, data) =>
    api.patch(`/jobs/${jobId}/applications/${applicationId}`, data),
};

export default jobService;

