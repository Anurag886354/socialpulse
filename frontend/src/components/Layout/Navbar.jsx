import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import { FiLogOut, FiUser, FiZap } from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { success } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    success('Logged out successfully');
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <div className="navbar-brand" onClick={() => navigate('/')}>
          <div className="navbar-logo">
            <FiZap />
          </div>
          <span className="navbar-title">SocialPulse</span>
        </div>

        <div className="navbar-actions">
          {user && (
            <>
              <div className="navbar-user">
                <div className="navbar-avatar">
                  <FiUser />
                </div>
                <span className="navbar-username">{user.username}</span>
              </div>
              <button className="btn btn-ghost btn-sm" onClick={handleLogout}>
                <FiLogOut />
                <span>Logout</span>
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
