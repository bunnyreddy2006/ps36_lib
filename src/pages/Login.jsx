import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, Lock, Mail, UserCheck, ShieldCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import BrandLogo from '../components/BrandLogo';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');

  const { login, showLoading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please enter both username and password.');
      return;
    }
    setError('');
    
    // Trigger Timed Loading Screen with Brand Logo
    showLoading({
      title: 'Authenticating User...',
      subtitle: `Verifying session for ${username}...`,
      variant: username.toLowerCase().includes('admin') ? 'admin' : 'default',
      duration: 1600,
      onComplete: async () => {
        try {
          const loggedUser = await login(username, password);
          if (loggedUser && loggedUser.role === 'ADMIN') {
            navigate('/campus');
          } else {
            navigate('/campus');
          }
        } catch (err) {
          setError(err.message || 'No user found');
        }
      }
    });
  };

  const handleQuickLogin = (role) => {
    setError('');
    const isAdm = role === 'ADMIN';

    showLoading({
      title: isAdm ? 'Accessing Admin Portal' : 'Accessing User Portal',
      subtitle: isAdm ? 'Authenticating with Spring Boot Gateway as admin...' : 'Authenticating with Spring Boot Gateway as user...',
      variant: isAdm ? 'admin' : 'default',
      duration: 1200,
      onComplete: async () => {
        if (isAdm) {
          await login('admin', 'admin123', 'ADMIN');
        } else {
          await login('user', 'user123', 'USER');
        }
        navigate('/campus');
      }
    });
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div style={{ textAlign: 'center', marginBottom: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <BrandLogo size="lg" animated={true} />
        </div>

        {error && (
          <div style={{ background: '#FEE2E2', border: '1px solid #FCA5A5', color: '#991B1B', padding: '0.75rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1.25rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username or Email</label>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Enter username or email (e.g. alexm or admin)"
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

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem', fontSize: '0.85rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: '#475569' }}>
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                style={{ accentColor: '#2563EB' }}
              />
              Remember me
            </label>
            <a href="#forgot" onClick={(e) => { e.preventDefault(); alert('Demo password reset instruction sent to registered email.'); }}>Forgot password?</a>
          </div>

          <button type="submit" className="btn btn-primary btn-lg" style={{ width: '100%' }}>
            <LogIn size={18} />
            Sign In
          </button>
        </form>

        {/* Demo Quick Presets */}
        <div style={{ marginTop: '1.75rem', paddingTop: '1.25rem', borderTop: '1px solid #E2E8F0' }}>
          <p style={{ fontSize: '0.75rem', color: '#64748B', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', textAlign: 'center', marginBottom: '0.75rem' }}>
            Instant Demo Sign In
          </p>
          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button
              onClick={() => handleQuickLogin('USER')}
              className="btn btn-sm btn-secondary"
              style={{ flex: 1, fontSize: '0.8rem' }}
            >
              <UserCheck size={14} color="#2563EB" />
              User Demo
            </button>
            <button
              onClick={() => handleQuickLogin('ADMIN')}
              className="btn btn-sm btn-secondary"
              style={{ flex: 1, fontSize: '0.8rem' }}
            >
              <ShieldCheck size={14} color="#F59E0B" />
              Admin Demo
            </button>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '1.25rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.875rem' }}>
          <div>
            Don't have an account?{' '}
            <Link to="/register" style={{ fontWeight: 600, color: '#2563EB' }}>
              Register
            </Link>
          </div>
          <Link to="/admin/login" style={{ fontWeight: 700, color: '#D97706', display: 'inline-flex', alignItems: 'center', gap: '4px', background: '#FEF3C7', padding: '0.35rem 0.65rem', borderRadius: '6px', fontSize: '0.8rem' }}>
            <ShieldCheck size={14} /> Admin Portal →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
