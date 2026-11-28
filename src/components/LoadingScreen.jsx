import React, { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';
import { ShieldCheck, CheckCircle2, Sparkles, Lock, BookOpen } from 'lucide-react';

const LoadingScreen = ({ 
  isVisible = false, 
  title = "Authenticating...", 
  subtitle = "Setting up your digital library experience", 
  variant = "default",
  onComplete,
  duration = 1600 
}) => {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);

  const isAdmin = variant === 'admin';

  const statusSteps = isAdmin ? [
    "Establishing Encrypted Admin Handshake...",
    "Verifying Administrative Privileges...",
    "Loading System Analytics & Catalog Logs...",
    "Access Granted! Entering Admin Console..."
  ] : [
    "Connecting to Secure Library Gateway...",
    "Validating User Credentials & Session...",
    "Retrieving Book Catalog & Saved Borrows...",
    "Welcome to BookSphere! Launching Dashboard..."
  ];

  useEffect(() => {
    if (!isVisible) {
      setProgress(0);
      setStatusIndex(0);
      return;
    }

    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const pct = Math.min(Math.round((elapsed / duration) * 100), 100);
      setProgress(pct);

      if (pct < 30) setStatusIndex(0);
      else if (pct < 65) setStatusIndex(1);
      else if (pct < 95) setStatusIndex(2);
      else setStatusIndex(3);

      if (pct >= 100) {
        clearInterval(interval);
        if (onComplete) {
          setTimeout(() => {
            onComplete();
          }, 150);
        }
      }
    }, 30);

    return () => clearInterval(interval);
  }, [isVisible, duration, onComplete]);

  if (!isVisible) return null;

  return (
    <div 
      className="loading-screen-overlay"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: isAdmin 
          ? 'radial-gradient(circle at center, rgba(15, 23, 42, 0.96) 0%, rgba(2, 6, 23, 0.99) 100%)'
          : 'radial-gradient(circle at center, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.98) 100%)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
        animation: 'overlayFadeIn 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}
    >
      {/* Background Decorative Ambient Particles & Grid */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `radial-gradient(${isAdmin ? 'rgba(245, 158, 11, 0.12)' : 'rgba(59, 130, 246, 0.12)'} 1px, transparent 1px)`,
        backgroundSize: '32px 32px',
        opacity: 0.6,
        pointerEvents: 'none'
      }} />

      {/* Main Glass Card Container */}
      <div style={{
        width: '100%',
        maxWidth: '460px',
        background: 'rgba(255, 255, 255, 0.03)',
        border: isAdmin ? '1px solid rgba(245, 158, 11, 0.3)' : '1px solid rgba(59, 130, 246, 0.25)',
        borderRadius: '24px',
        padding: '3rem 2rem',
        boxShadow: isAdmin 
          ? '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(245, 158, 11, 0.2)' 
          : '0 25px 50px -12px rgba(0, 0, 0, 0.7), 0 0 30px rgba(37, 99, 235, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        position: 'relative',
        zIndex: 2,
        overflow: 'hidden'
      }}>
        {/* Top Glow Accent Bar */}
        <div style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: isAdmin
            ? 'linear-gradient(90deg, #FBBF24, #F59E0B, #D97706)'
            : 'linear-gradient(90deg, #60A5FA, #2563EB, #1D4ED8)'
        }} />

        {/* Animated Brand Emblem wrapper with rotating halo ring */}
        <div style={{ position: 'relative', marginBottom: '2rem' }}>
          {/* Rotating Spinner Halo */}
          <div style={{
            position: 'absolute',
            inset: '-14px',
            borderRadius: '28px',
            border: `2px dashed ${isAdmin ? 'rgba(245, 158, 11, 0.4)' : 'rgba(96, 165, 250, 0.4)'}`,
            animation: 'spinRing 8s linear infinite'
          }} />

          {/* Pulse Glow Effect */}
          <div style={{
            position: 'absolute',
            inset: '-20px',
            borderRadius: '50%',
            background: isAdmin 
              ? 'radial-gradient(circle, rgba(245, 158, 11, 0.3) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(59, 130, 246, 0.35) 0%, transparent 70%)',
            animation: 'pulseGlow 2s infinite ease-in-out'
          }} />

          <BrandLogo 
            size="hero" 
            variant={isAdmin ? 'admin' : 'light'} 
            showText={false} 
            animated={true} 
          />
        </div>

        {/* Title & Brand Name */}
        <h2 style={{
          fontFamily: "'Outfit', sans-serif",
          fontSize: '1.75rem',
          fontWeight: 800,
          color: '#FFFFFF',
          letterSpacing: '-0.02em',
          marginBottom: '0.25rem'
        }}>
          {title}
        </h2>
        
        <p style={{
          fontSize: '0.875rem',
          color: '#94A3B8',
          marginBottom: '1.75rem',
          fontWeight: 500
        }}>
          {subtitle}
        </p>

        {/* Dynamic Animated Progress Bar */}
        <div style={{ width: '100%', marginBottom: '1.25rem' }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '0.75rem',
            color: isAdmin ? '#FBBF24' : '#93C5FD',
            fontWeight: 600,
            marginBottom: '0.5rem',
            letterSpacing: '0.05em'
          }}>
            <span>SYSTEM INITIALIZATION</span>
            <span>{progress}%</span>
          </div>

          <div style={{
            width: '100%',
            height: '8px',
            background: 'rgba(255, 255, 255, 0.08)',
            borderRadius: '999px',
            overflow: 'hidden',
            position: 'relative',
            boxShadow: 'inset 0 1px 3px rgba(0, 0, 0, 0.4)'
          }}>
            <div style={{
              height: '100%',
              width: `${progress}%`,
              background: isAdmin
                ? 'linear-gradient(90deg, #FBBF24, #F59E0B)'
                : 'linear-gradient(90deg, #60A5FA, #2563EB)',
              borderRadius: '999px',
              transition: 'width 0.1s linear',
              boxShadow: isAdmin 
                ? '0 0 12px rgba(245, 158, 11, 0.8)' 
                : '0 0 12px rgba(59, 130, 246, 0.8)'
            }} />
          </div>
        </div>

        {/* Status Message Step Indicator */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          background: 'rgba(0, 0, 0, 0.3)',
          padding: '0.6rem 1rem',
          borderRadius: '12px',
          border: '1px solid rgba(255, 255, 255, 0.06)',
          width: '100%',
          justifyContent: 'center',
          minHeight: '44px'
        }}>
          {progress === 100 ? (
            <CheckCircle2 size={16} color="#10B981" />
          ) : (
            <div className="mini-spinner" style={{
              width: '14px',
              height: '14px',
              border: `2px solid ${isAdmin ? '#F59E0B' : '#3B82F6'}`,
              borderTopColor: 'transparent',
              borderRadius: '50%',
              animation: 'spin 0.8s linear infinite'
            }} />
          )}

          <span style={{
            fontSize: '0.8rem',
            color: progress === 100 ? '#10B981' : '#CBD5E1',
            fontWeight: 500,
            transition: 'color 0.2s ease'
          }}>
            {statusSteps[statusIndex]}
          </span>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
