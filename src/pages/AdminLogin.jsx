import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LogIn, Lock, Mail, ArrowLeft, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/BrandLogo';

const AdminLogin = () => {
  const [username, setUsername] = useState('neeraj');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const { login, showLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please enter admin credentials.');
      return;
    }
    setError('');
    
    showLoading({
      title: 'Authenticating Admin Portal...',
      subtitle: 'Verifying administrative security credentials...',
      variant: 'admin',
      duration: 1600,
      onComplete: async () => {
        try {
          await login(username, password, 'ADMIN');
          navigate('/campus');
        } catch (err) {
          setError(err.message || 'No user found');
        }
      }
    });
  };

  return (
    <div className="auth-page" style={{ background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)' }}>
      <div className="auth-card" style={{ borderTop: '4px solid #F59E0B' }}>
        <div style={{ textAlign: 'center', marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <BrandLogo size="lg" variant="admin" animated={true} />
        </div>

        {error && (
          <div style={{ background: '#FEE2E2', border: '1px solid #FCA5A5', color: '#991B1B', padding: '0.75rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Admin Username or Email</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Enter admin username or email"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
              <Mail size={18} color="#94A3B8" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: 'relative' }}>
              <input
                type="password"
                className="form-input"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
              />
              <Lock size={18} color="#94A3B8" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
            </div>
          </div>

          <button type="submit" className="btn btn-lg" style={{ width: '100%', backgroundColor: '#0F172A', color: 'white', marginTop: '0.5rem', border: '1px solid rgba(245, 158, 11, 0.4)' }}>
            <ShieldCheck size={18} color="#F59E0B" />
            Sign In as Admin
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid #E2E8F0', fontSize: '0.875rem' }}>
          <Link to="/login" style={{ color: '#2563EB', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <User size={16} /> Switch to Reader / User Login
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
