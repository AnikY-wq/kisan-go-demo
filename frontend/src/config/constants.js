export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';
export const APP_NAME = import.meta.env.VITE_APP_NAME || 'KISANGO';
export const APP_TAGLINE = import.meta.env.VITE_APP_TAGLINE || "India's First Agri & Labor Platform";

export const BRAND_COLORS = {
  primary: '#4CAF50',
  accent: '#FFC107',
  dark: '#333333',
  white: '#FFFFFF',
};

export const ROLES = {
  CONSUMER: 'consumer',
  FARMER: 'farmer',
  WORKER: 'worker',
  ADMIN: 'admin',
};

export const ORDER_STATUSES = {
  PENDING: 'pending',
  CONFIRMED: 'confirmed',
  OUT_FOR_DELIVERY: 'out_for_delivery',
  DELIVERED: 'delivered',
  CANCELLED: 'cancelled',
};

export const KYC_STATUSES = {
  NOT_STARTED: 'not_started',
  PENDING: 'pending',
  APPROVED: 'approved',
  REJECTED: 'rejected',
};

