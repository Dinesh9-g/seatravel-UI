import { Link } from 'react-router-dom';
import '../components/Css/Header.css';
const Header = ({ currentUser, logoutUser }) => {
  const handleLogout = () => {
    logoutUser();
    window.location.replace('/');
  };

  return (
    <header>
      <nav>
        <div className="logo">
          <Link to="/">Oceanic Voyages</Link>
        </div>
        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/voyages">Voyages</Link></li>
          <li><Link to="/booking">Book Now</Link></li>
          {currentUser?.role === 'admin' && (
            <li><Link to="/admin">Admin Dashboard</Link></li>
          )}
          <li>
            {currentUser ? (
              <Link to="/my-account">
                Welcome, {(currentUser.name || 'User').split(' ')[0]}
              </Link>
            ) : (
              <Link to="/my-account">My Account</Link>
            )}
          </li>
          {currentUser && (
            <li>
              <button type="button" onClick={handleLogout}>Logout</button>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
};

export default Header;