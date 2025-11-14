import { create } from 'zustand';
import configService from '../services/config.service';

export const useConfigStore = create((set, get) => ({
  config: null,
  loading: false,
  error: null,

  fetchConfig: async () => {
    try {
      set({ loading: true, error: null });
      const response = await configService.getConfig();
      set({ config: response.data, loading: false });
      return response.data;
    } catch (error) {
      set({ error: error.message, loading: false });
      throw error;
    }
  },

  updateConfig: async (key, value) => {
    try {
      const response = await configService.updateConfig({ key, value });
      const config = get().config;
      set({ config: { ...config, [key]: value } });
      return response;
    } catch (error) {
      set({ error: error.message });
      throw error;
    }
  },

  getCategory: (categoryId) => {
    const categories = get().config?.PRODUCT_CATEGORIES || [];
    return categories.find((cat) => cat.id === categoryId);
  },

  getWorkType: (workTypeId) => {
    const workTypes = get().config?.WORK_TYPES || [];
    return workTypes.find((type) => type.id === workTypeId);
  },
}));

