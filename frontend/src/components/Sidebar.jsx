import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Sidebar.css';

const studentLinks = [
  { path: '/student/dashboard', icon: '📊', label: 'Dashboard' },
  { path: '/student/profile', icon: '👤', label: 'My Profile' },
  { path: '/student/simulation', icon: '🧪', label: 'What-If Simulation' },
  { path: '/student/predictions', icon: '🤖', label: 'AI Predictions' },
];

const staffLinks = [
  { path: '/staff/dashboard', icon: '📊', label: 'Dashboard' },
  { path: '/staff/students', icon: '👥', label: 'Students' },
  { path: '/staff/behavioral', icon: '🧠', label: 'Behavioral Analysis' },
  { path: '/staff/predictions', icon: '🤖', label: 'AI Predictions' },
];

export default function Sidebar() {
  const { role, logout, user } = useAuth();
  const navigate = useNavigate();
  const links = role === 'student' ? studentLinks : staffLinks;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-icon">🎓</span>
        <span className="logo-text gradient-text">Digital Twin</span>
      </div>

      <div className="sidebar-user">
        <div className="user-avatar">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div className="user-info">
          <p className="user-name">{user?.name}</p>
          <p className="user-role">{role === 'student' ? '🎓 Student' : '👨‍🏫 Staff'}</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {links.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            className={({ isActive }) =>
              `nav-link ${isActive ? 'active' : ''}`
            }
          >
            <span className="nav-icon">{link.icon}</span>
            <span className="nav-label">{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <button className="logout-btn" onClick={handleLogout}>
        🚪 Logout
      </button>
    </div>
  );
}