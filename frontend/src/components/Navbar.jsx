import './Navbar.css';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ title }) {
  const { user } = useAuth();

  return (
    <div className="navbar">
      <h1 className="navbar-title">{title}</h1>
      <div className="navbar-right">
        <div className="navbar-greeting">
          Welcome back, <span>{user?.name?.split(' ')[0]}</span> 👋
        </div>
      </div>
    </div>
  );
}