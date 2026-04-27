import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Leaf, UserCircle, Settings, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { isAuthenticated, role, userName, toggleRole, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar glass-panel">
      <div className="navbar-container container flex-between">
        <NavLink to="/" className="navbar-brand flex-center">
          <Leaf className="brand-icon text-primary" />
          <span className="brand-text">EcoLearn</span>
        </NavLink>

        {isAuthenticated && (
          <div className="navbar-links flex-center">
            <NavLink to="/dashboard" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Dashboard</NavLink>
            <NavLink to="/lessons" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Lessons</NavLink>
            <NavLink to="/projects" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Projects</NavLink>
          </div>
        )}

        <div className="navbar-actions flex-center" style={{ gap: '1rem' }}>
          {isAuthenticated ? (
            <>
              <button className="role-toggle btn btn-outline" onClick={toggleRole}>
                {role === 'admin' ? <Settings size={16} /> : <UserCircle size={16} />}
                <span>{userName}</span>
              </button>
              <button className="btn btn-outline" onClick={handleLogout} style={{ padding: '0.5rem' }} title="Logout">
                <LogOut size={16} />
              </button>
            </>
          ) : (
            <NavLink to="/login" className="btn btn-primary">Log In</NavLink>
          )}
        </div>
      </div>
    </nav>
  );
}
