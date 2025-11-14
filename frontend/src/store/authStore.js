import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import authService from '../services/auth.service';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      loading: false,
      error: null,

      login: async (phone, otp, role = 'consumer') => {
        try {
          set({ loading: true, error: null });
          const response = await authService.verifyOTP(phone, otp, role);
          set({
            user: response.user,
            token: response.token,
            isAuthenticated: true,
            loading: false,
          });
          localStorage.setItem('token', response.token);
          return response;
        } catch (error) {
          set({ error: error.message, loading: false });
          throw error;
        }
      },

      adminLogin: async (username, password) => {
        try {
          console.log('[AUTH STORE] Admin login attempt:', { username, hasPassword: !!password });
          set({ loading: true, error: null });
          
          console.log('[AUTH STORE] Calling authService.adminLogin...');
          const response = await authService.adminLogin(username, password);
          console.log('[AUTH STORE] Login response received:', { 
            success: response.success,
            hasToken: !!response.token,
            hasAdmin: !!response.admin 
          });
          
          set({
            user: { ...response.admin, role: 'admin' },
            token: response.token,
            isAuthenticated: true,
            loading: false,
          });
          localStorage.setItem('token', response.token);
          console.log('[AUTH STORE] Admin login successful, token stored');
          return response;
        } catch (error) {
          console.error('[AUTH STORE] Admin login error:', {
            message: error.message,
            error: error,
          });
          set({ error: error.message, loading: false });
          throw error;
        }
      },

      logout: () => {
        set({ user: null, token: null, isAuthenticated: false });
        localStorage.removeItem('token');
      },

      updateUser: (userData) => {
        set({ user: { ...get().user, ...userData } });
      },

      fetchUser: async () => {
        try {
          const response = await authService.getMe();
          set({ user: response.data });
          return response.data;
        } catch (error) {
          set({ error: error.message });
          throw error;
        }
      },

      isAdmin: () => {
        return get().user?.role === 'admin';
      },

      isFarmer: () => {
        return get().user?.role === 'farmer';
      },

      isWorker: () => {
        return get().user?.role === 'worker';
      },

      hasKYC: () => {
        return get().user?.kycVerified === true;
      },
    }),
    {
      name: 'kisango-auth',
      partialize: (state) => ({
        user: state.user,
        token: state.token,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
);

