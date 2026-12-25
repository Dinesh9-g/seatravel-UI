import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../components/Css/MyAccount.css';

const AdminLogin = ({ loginUser, currentUser }) => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'admin', password: '123456' });
  const [error, setError] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      await loginUser(form);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (currentUser?.role === 'admin') {
      navigate('/admin', { replace: true });
    }
  }, [currentUser, navigate]);

  return (
    <div className="auth-container">
      <div className="auth-forms" style={{ display: 'block', maxWidth: '420px' }}>
        <div className="login-form">
          <h2>Admin Login</h2>
          {error && <p role="alert" style={{ color: '#b00020' }}>{error}</p>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Admin ID</label>
              <input
                type="text"
                value={form.email}
                onChange={(event) => setForm({ ...form, email: event.target.value })}
                placeholder="admin"
                required
              />
            </div>
            <div className="form-group">
              <label>Password</label>
              <input
                type="password"
                value={form.password}
                onChange={(event) => setForm({ ...form, password: event.target.value })}
                placeholder="123456"
                required
              />
            </div>
            <button type="submit" className="cta-button">Login to Dashboard</button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
