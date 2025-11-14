import { BrowserRouter } from 'react-router-dom';
import { useEffect } from 'react';
import { useAuthStore } from './store/authStore';
import { useConfigStore } from './store/configStore';
import AppRoutes from './routes/routes';

function App() {
  const { token, fetchUser } = useAuthStore();
  const { fetchConfig } = useConfigStore();

  useEffect(() => {
    // Fetch config on app load
    fetchConfig().catch(console.error);

    // Fetch user if token exists
    if (token) {
      fetchUser().catch(console.error);
    }
  }, [token, fetchUser, fetchConfig]);

  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
