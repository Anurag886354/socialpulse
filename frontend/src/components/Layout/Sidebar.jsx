import { NavLink, useLocation } from 'react-router-dom';
import { FiHome, FiEdit3, FiClock, FiFileText, FiList, FiX } from 'react-icons/fi';
import './Sidebar.css';

const navItems = [
  { path: '/', icon: FiHome, label: 'Dashboard' },
  { path: '/compose', icon: FiEdit3, label: 'Compose' },
  { path: '/history', icon: FiList, label: 'History' },
  { path: '/drafts', icon: FiFileText, label: 'Drafts' },
  { path: '/scheduled', icon: FiClock, label: 'Scheduled' },
];

const Sidebar = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}
      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        <div className="sidebar-header">
          <span className="sidebar-heading">Menu</span>
          <button className="sidebar-close btn btn-icon btn-ghost" onClick={onClose}>
            <FiX />
          </button>
        </div>

        <nav className="sidebar-nav">
          {navItems.map(({ path, icon: Icon, label }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `sidebar-link ${isActive ? 'sidebar-link-active' : ''}`
              }
              onClick={onClose}
            >
              <Icon className="sidebar-link-icon" />
              <span>{label}</span>
              {location.pathname === path && <div className="sidebar-indicator" />}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-footer-text">
            <span className="sidebar-version">SocialPulse v1.0</span>
            <span className="sidebar-subtitle">Social Media Composer</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
