import { useState, useEffect, useCallback } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import Home from './pages/Home';
import Voyages from './pages/Voyages';
import Booking from './pages/Booking';
import MyAccount from './pages/MyAccount';
import Admin from './pages/Admin';
import AdminLogin from './pages/AdminLogin';
import { api } from './services/api';

function App() {
  const [voyages, setVoyages] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [users, setUsers] = useState([]);
  const [adminStats, setAdminStats] = useState(null);
  const [currentUser, setCurrentUser] = useState(null);
  const [error, setError] = useState('');

  const loadBookings = useCallback(async () => {
    try {
      setBookings(await api.getBookings());
    } catch (err) {
      setError(err.message);
    }
  }, []);

  useEffect(() => {
    api.seedVoyages()
      .catch(() => null)
      .then(() => api.getVoyages())
      .then(setVoyages)
      .catch((err) => setError(err.message));
    const storedUser = localStorage.getItem('seaTravelUser');
    const token = localStorage.getItem('seaTravelToken');
    if (storedUser && token) {
      const restoredUser = JSON.parse(storedUser);
      setCurrentUser(restoredUser);
    }
  }, []);

  useEffect(() => {
    if (!currentUser) return;
    loadBookings();
    if (currentUser.role === 'admin') {
      api.getUsers().then(setUsers).catch((err) => setError(err.message));
      api.getStatistics().then(setAdminStats).catch((err) => setError(err.message));
    }
  }, [currentUser, loadBookings]);

  const loginUser = async (credentials) => {
    const result = await api.login(credentials);
    localStorage.setItem('seaTravelToken', result.token);
    localStorage.setItem('seaTravelUser', JSON.stringify(result.user));
    setCurrentUser(result.user);
  };

  const addUser = async (data) => {
    const result = await api.register(data);
    localStorage.setItem('seaTravelToken', result.token);
    localStorage.setItem('seaTravelUser', JSON.stringify(result.user));
    setCurrentUser(result.user);
  };

  const logoutUser = () => {
    localStorage.removeItem('seaTravelToken');
    localStorage.removeItem('seaTravelUser');
    setCurrentUser(null);
    setBookings([]);
    setUsers([]);
    setAdminStats(null);
    setError('');
  };

  const addBooking = async (booking) => {
    const created = await api.createBooking(booking);
    await loadBookings();
    const refreshed = await api.getVoyages();
    setVoyages(refreshed);
    return created;
  };

  const cancelBooking = async (bookingId) => {
    await api.cancelBooking(bookingId);
    await loadBookings();
    setVoyages(await api.getVoyages());
  };

  const addVoyage = async (voyage) => {
    const created = await api.createVoyage(voyage);
    setVoyages((current) => [...current, created]);
    return created;
  };

  return (
    <Router>
      <ScrollToTop />
      <div className="App">
        <Header currentUser={currentUser} logoutUser={logoutUser} />
        {error && <div role="alert" style={{ padding: '12px', textAlign: 'center', color: '#b00020' }}>{error}</div>}
        <main>
          <Routes>
            <Route path="/" element={<Home voyages={voyages} />} />
            <Route path="/voyages" element={<Voyages voyages={voyages} />} />
            <Route 
              path="/booking" 
              element={
                <Booking 
                  voyages={voyages} 
                  currentUser={currentUser} 
                  addBooking={addBooking} 
                />
              } 
            />
            <Route 
              path="/my-account" 
              element={
                <MyAccount 
                  bookings={bookings} 
                  voyages={voyages} 
                  users={users}
                  currentUser={currentUser} 
                  loginUser={loginUser} 
                  addUser={addUser} 
                  cancelBooking={cancelBooking}
                />
              } 
            />
            <Route 
              path="/admin" 
              element={
                currentUser?.role === 'admin' ? (
                  <Admin 
                    voyages={voyages} 
                    bookings={bookings}
                    users={users}
                    statistics={adminStats}
                    addVoyage={addVoyage} 
                  />
                ) : (
                  <Navigate to="/admin-login" replace />
                )
              } 
            />
            <Route
              path="/admin-login"
              element={<AdminLogin loginUser={loginUser} currentUser={currentUser} />}
            />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;