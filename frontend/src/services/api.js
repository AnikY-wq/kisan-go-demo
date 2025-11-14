import { API_BASE_URL } from '../config/constants';

class ApiClient {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }

  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    const token = localStorage.getItem('token');

    console.log('[API] Request:', {
      url,
      method: options.method || 'GET',
      endpoint,
      hasToken: !!token,
    });

    const config = {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options.headers,
      },
    };

    if (options.body) {
      console.log('[API] Request body:', options.body);
    }

    try {
      const response = await fetch(url, config);
      console.log('[API] Response status:', response.status, response.statusText);
      
      const data = await response.json();
      console.log('[API] Response data:', data);

      if (!response.ok) {
        console.error('[API] Request failed:', {
          status: response.status,
          error: data.error,
          message: data.error?.message,
        });
        throw new Error(data.error?.message || 'Request failed');
      }

      return data;
    } catch (error) {
      console.error('[API] Error:', {
        message: error.message,
        endpoint,
        url,
        stack: error.stack,
      });
      throw error;
    }
  }

  get(endpoint, options) {
    return this.request(endpoint, { ...options, method: 'GET' });
  }

  post(endpoint, body, options) {
    return this.request(endpoint, {
      ...options,
      method: 'POST',
      body: JSON.stringify(body),
    });
  }

  patch(endpoint, body, options) {
    return this.request(endpoint, {
      ...options,
      method: 'PATCH',
      body: JSON.stringify(body),
    });
  }

  delete(endpoint, options) {
    return this.request(endpoint, { ...options, method: 'DELETE' });
  }

  upload(endpoint, formData, options) {
    const token = localStorage.getItem('token');
    return fetch(`${this.baseURL}${endpoint}`, {
      ...options,
      method: 'POST',
      headers: {
        ...(token && { Authorization: `Bearer ${token}` }),
        ...options?.headers,
      },
      body: formData,
    }).then(async (response) => {
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error?.message || 'Upload failed');
      }
      return data;
    });
  }
}

export default new ApiClient(API_BASE_URL);

