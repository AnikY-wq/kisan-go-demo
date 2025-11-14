import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/authStore';
import authService from '../../services/auth.service';

const LoginPage = () => {
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState('phone'); // 'phone' or 'otp'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [mockOTP, setMockOTP] = useState('');
  
  // Separate state for admin login
  const [adminUsername, setAdminUsername] = useState('');
  const [adminPassword, setAdminPassword] = useState('');

  const { login, adminLogin } = useAuthStore();
  const navigate = useNavigate();

  const handleSendOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authService.sendOTP(phone);
      if (response.mockOTP) {
        setMockOTP(response.mockOTP);
      }
      setStep('otp');
    } catch (err) {
      setError(err.message || 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOTP = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await login(phone, otp);
      navigate('/');
    } catch (err) {
      setError(err.message || 'Invalid OTP');
    } finally {
      setLoading(false);
    }
  };

  const handleAdminLogin = async (e) => {
    e.preventDefault();
    console.log('[LOGIN PAGE] Admin login form submitted:', {
      username: adminUsername,
      passwordLength: adminPassword.length,
      hasUsername: !!adminUsername,
      hasPassword: !!adminPassword,
    });
    
    setLoading(true);
    setError('');

    try {
      console.log('[LOGIN PAGE] Calling adminLogin...');
      await adminLogin(adminUsername, adminPassword);
      console.log('[LOGIN PAGE] Admin login successful, navigating...');
      navigate('/admin');
    } catch (err) {
      console.error('[LOGIN PAGE] Admin login error:', {
        message: err.message,
        error: err,
      });
      setError(err.message || 'Invalid credentials');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4">
      <div className="max-w-md w-full bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-3xl font-bold text-center text-primary mb-8">Login to KISANGO</h2>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
            {error}
          </div>
        )}

        {step === 'phone' ? (
          <form onSubmit={handleSendOTP}>
            <div className="mb-4">
              <label className="block text-gray-700 mb-2">Phone Number</label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                placeholder="+919876543210"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-2 rounded hover:bg-primary-dark disabled:opacity-50"
            >
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <>
            {mockOTP && (
              <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded mb-4">
                <p className="font-semibold">Mock OTP (Development): {mockOTP}</p>
              </div>
            )}
            <form onSubmit={handleVerifyOTP}>
              <div className="mb-4">
                <label className="block text-gray-700 mb-2">Enter OTP</label>
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="1234"
                  maxLength="4"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-primary text-white py-2 rounded hover:bg-primary-dark disabled:opacity-50 mb-2"
              >
                {loading ? 'Verifying...' : 'Verify OTP'}
              </button>
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="w-full text-gray-600 py-2"
              >
                Change Phone Number
              </button>
            </form>
          </>
        )}

        <div className="mt-6 pt-6 border-t">
          <p className="text-center text-gray-600 mb-4 font-semibold">Admin Login</p>
          <form onSubmit={handleAdminLogin}>
            <div className="mb-3">
              <label className="block text-gray-700 mb-2 text-sm">Username</label>
              <input
                type="text"
                value={adminUsername}
                onChange={(e) => setAdminUsername(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Enter admin username"
                required
              />
            </div>
            <div className="mb-3">
              <label className="block text-gray-700 mb-2 text-sm">Password</label>
              <input
                type="password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-accent"
                placeholder="Enter admin password"
                required
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-accent-500 text-gray-900 py-2 rounded hover:bg-accent-600 disabled:opacity-50 font-semibold transition"
            >
              {loading ? 'Logging in...' : 'Admin Login'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;

