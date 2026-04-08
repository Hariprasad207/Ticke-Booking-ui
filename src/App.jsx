import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Home from './pages/Home';
import EventsPage from './pages/EventsPage';
import ShowListPage from './pages/ShowListPage';
import SeatSelectionPageWrapper from './pages/SeatSelectionPageWrapper';
import AdminPage from './pages/AdminPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';

import api from './services/api';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '');
  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  useEffect(() => {
    if (token) {
      api.get('/api/auth/me')
        .then((res) => setUser(res.data))
        .catch(() => logout())
        .finally(() => setLoadingUser(false));
    } else {
      setLoadingUser(false);
    }
  }, [token]);

  const logout = () => {
    localStorage.removeItem('token');
    setToken('');
    setUser(null);
  };

  const handleAuthSuccess = (newToken) => {
    localStorage.setItem('token', newToken);
    setToken(newToken);
  };

  if (loadingUser) {
    return <div>Loading...</div>;
  }

  return (
    <Routes>
      <Route path="/" element={token && user ? <Navigate to="/events" replace /> : <Home onAuthSuccess={handleAuthSuccess} />} />
      <Route path="/booking-confirmation" element={token && user ? <BookingConfirmationPage user={user} onLogout={logout} /> : <Navigate to="/" replace />} />
      <Route path="/events" element={token && user ? <EventsPage user={user} onLogout={logout} /> : <Navigate to="/" replace />} />

      <Route path="/events/:eventId/shows" element={token && user ? <ShowListPage user={user} onLogout={logout} /> : <Navigate to="/" replace />} />

      <Route path="/seats/:showId" element={token && user ? <SeatSelectionPageWrapper user={user} onLogout={logout} /> : <Navigate to="/" replace />} />

      <Route path="/admin" element={user?.role === "admin" ? <AdminPage /> : <Navigate to="/" replace />} />

      <Route path="*" element={<Navigate to={token ? "/events" : "/"} replace />} />
    </Routes>
  );
}

export default App;