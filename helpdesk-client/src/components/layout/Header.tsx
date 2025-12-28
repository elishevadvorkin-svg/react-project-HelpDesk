import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logout } from '../../store/slices/authSlice';
import type { RootState } from '../../store/store';
import './Header.css';

const Header = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/dashboard" className="logo">
          Helpdesk System
        </Link>

        <nav className="nav">
          <Link to="/dashboard" className="nav-link">
            דף הבית
          </Link>
          <Link to="/tickets" className="nav-link">
            טיקטים
          </Link>
          {user?.role === 'customer' && (
            <Link to="/tickets/new" className="nav-link btn-new-ticket">
              פתח טיקט +
            </Link>
          )}
          {user?.role === 'admin' && (
            <>
              <Link to="/admin/statuses" className="nav-link">
                סטטוסים
              </Link>
              <Link to="/admin/priorities" className="nav-link">
                דחיפויות
              </Link>
            </>
          )}
        </nav>

        <div className="user-menu">
          <span className="user-name">{user?.name || user?.email}</span>
          <span className="user-role">({user?.role})</span>
          <button onClick={handleLogout} className="btn-logout">
            יציאה
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;