import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LogOut, User, ShieldCheck, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from './BrandLogo';

const Navbar = () => {
  const { user, logout, isAdmin, switchRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout(() => {
      navigate('/login');
    });
  };

  const handleSwitchRole = () => {
    const nextRole = isAdmin ? 'USER' : 'ADMIN';
    switchRole(nextRole, () => {
      navigate(nextRole === 'ADMIN' ? '/admin' : '/dashboard');
    });
  };

  if (!user) return null;

  return (
    <header className="navbar">
      <Link to={isAdmin ? "/admin" : "/dashboard"} className="navbar-brand">
        <BrandLogo size="sm" variant={isAdmin ? 'admin' : 'light'} />
      </Link>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
        {/* Quick Role Switcher Button for Testing/Demo */}
        <button
          onClick={handleSwitchRole}
          className="btn btn-sm"
          style={{
            backgroundColor: isAdmin ? 'rgba(245, 158, 11, 0.15)' : 'rgba(255, 255, 255, 0.1)',
            color: isAdmin ? '#FCD34D' : '#E2E8F0',
            border: isAdmin ? '1px solid rgba(245, 158, 11, 0.4)' : '1px solid rgba(255, 255, 255, 0.2)'
          }}
          title="Toggle view between User & Admin role"
        >
          <RefreshCw size={14} />
          Switch to {isAdmin ? 'User Mode' : 'Admin Mode'}
        </button>

        {/* User Info Badge */}
        <div className="user-profile-badge">
          <div className="user-avatar" style={{
            background: isAdmin ? 'linear-gradient(135deg, #F59E0B, #D97706)' : 'linear-gradient(135deg, #3B82F6, #1D4ED8)'
          }}>
            {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#FFFFFF', lineHeight: 1.1 }}>
              {user.name}
            </span>
            <span style={{ fontSize: '0.7rem', color: isAdmin ? '#F59E0B' : '#93C5FD', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '2px' }}>
              {isAdmin ? <ShieldCheck size={10} /> : <User size={10} />}
              {user.role}
            </span>
          </div>
        </div>

        {/* Logout Button */}
        <button onClick={handleLogout} className="btn btn-sm btn-danger" style={{ padding: '0.4rem 0.75rem' }}>
          <LogOut size={16} />
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
