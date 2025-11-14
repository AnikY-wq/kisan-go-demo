import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import { useCartStore } from '../../store/cartStore';

const MainLayout = () => {
  const { user, isAuthenticated, logout } = useAuthStore();
  const { getItemCount } = useCartStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-2">
              <span className="text-2xl font-bold text-primary">KISANGO</span>
            </Link>

            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/products" className="text-gray-700 hover:text-primary">
                Products
              </Link>
              {isAuthenticated && (
                <>
                  {user?.role === 'farmer' && (
                    <Link to="/farmer/dashboard" className="text-gray-700 hover:text-primary">
                      Farmer Dashboard
                    </Link>
                  )}
                  {user?.role === 'worker' && (
                    <Link to="/worker/dashboard" className="text-gray-700 hover:text-primary">
                      Worker Dashboard
                    </Link>
                  )}
                  {user?.role === 'admin' && (
                    <Link to="/admin" className="text-gray-700 hover:text-primary">
                      Admin Panel
                    </Link>
                  )}
                  <Link to="/orders" className="text-gray-700 hover:text-primary">
                    Orders
                  </Link>
                  <Link to="/cart" className="text-gray-700 hover:text-primary relative">
                    Cart
                    {getItemCount() > 0 && (
                      <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                        {getItemCount()}
                      </span>
                    )}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="text-gray-700 hover:text-primary"
                  >
                    Logout
                  </button>
                </>
              )}
              {!isAuthenticated && (
                <Link to="/login" className="bg-primary text-white px-4 py-2 rounded">
                  Login
                </Link>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 KISANGO. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;

