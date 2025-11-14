import { Routes, Route, Navigate } from 'react-router-dom';
import { ProtectedRoute, AdminRoute } from './ProtectedRoute';

// Layouts
import MainLayout from '../components/layouts/MainLayout';
import AdminLayout from '../components/layouts/AdminLayout';

// Public Pages
import LoginPage from '../pages/public/LoginPage';
import HomePage from '../pages/public/HomePage';
import ProductsPage from '../pages/public/ProductsPage';
import ProductDetailPage from '../pages/public/ProductDetailPage';

// Consumer Pages
import CartPage from '../pages/consumer/CartPage';
import CheckoutPage from '../pages/consumer/CheckoutPage';
import OrderHistoryPage from '../pages/consumer/OrderHistoryPage';

// Farmer Pages
import FarmerDashboard from '../pages/farmer/FarmerDashboard';
import SellProducePage from '../pages/farmer/SellProducePage';
import HireWorkerPage from '../pages/farmer/HireWorkerPage';

// Worker Pages
import WorkerDashboard from '../pages/worker/WorkerDashboard';
import JobsPage from '../pages/worker/JobsPage';

// Admin Pages
import AdminDashboard from '../pages/admin/AdminDashboard';
import AdminProducts from '../pages/admin/AdminProducts';
import AdminOrders from '../pages/admin/AdminOrders';
import AdminJobs from '../pages/admin/AdminJobs';
import AdminKYC from '../pages/admin/AdminKYC';
import AdminConfig from '../pages/admin/AdminConfig';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<HomePage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="products/:id" element={<ProductDetailPage />} />

        {/* Consumer Routes */}
        <Route
          path="cart"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="checkout"
          element={
            <ProtectedRoute>
              <CheckoutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="orders"
          element={
            <ProtectedRoute>
              <OrderHistoryPage />
            </ProtectedRoute>
          }
        />

        {/* Farmer Routes */}
        <Route
          path="farmer/dashboard"
          element={
            <ProtectedRoute requiredRole="farmer">
              <FarmerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="farmer/sell-produce"
          element={
            <ProtectedRoute requiredRole="farmer">
              <SellProducePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="farmer/hire-worker"
          element={
            <ProtectedRoute requiredRole="farmer">
              <HireWorkerPage />
            </ProtectedRoute>
          }
        />

        {/* Worker Routes */}
        <Route
          path="worker/dashboard"
          element={
            <ProtectedRoute requiredRole="worker">
              <WorkerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="worker/jobs"
          element={
            <ProtectedRoute requiredRole="worker">
              <JobsPage />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* Admin Routes */}
      <Route
        path="/admin"
        element={
          <AdminRoute>
            <AdminLayout />
          </AdminRoute>
        }
      >
        <Route index element={<AdminDashboard />} />
        <Route path="products" element={<AdminProducts />} />
        <Route path="orders" element={<AdminOrders />} />
        <Route path="jobs" element={<AdminJobs />} />
        <Route path="kyc" element={<AdminKYC />} />
        <Route path="config" element={<AdminConfig />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default AppRoutes;

