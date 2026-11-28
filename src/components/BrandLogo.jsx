import React from 'react';

const BrandLogo = ({ 
  size = 'md', 
  variant = 'default', 
  showText = true, 
  subtitle = true,
  animated = false,
  className = ''
}) => {
  // Size mapping
  const sizeDimensions = {
    sm: { icon: 34, font: '1.25rem', sub: '0.55rem', sub2: '0.5rem', gap: '0.6rem' },
    md: { icon: 48, font: '1.65rem', sub: '0.68rem', sub2: '0.6rem', gap: '0.85rem' },
    lg: { icon: 68, font: '2.1rem', sub: '0.8rem', sub2: '0.7rem', gap: '1.1rem' },
    xl: { icon: 92, font: '2.75rem', sub: '0.95rem', sub2: '0.82rem', gap: '1.4rem' },
    hero: { icon: 120, font: '3.5rem', sub: '1.15rem', sub2: '0.95rem', gap: '1.75rem' }
  };

  const dim = sizeDimensions[size] || sizeDimensions.md;

  const isAdmin = variant === 'admin';
  const isLight = variant === 'light';

  // Unique ID prefix for gradients
  const rawId = React.useId();
  const gradientId = `bs-grad-${variant}-${rawId.replace(/:/g, '')}`;

  return (
    <div className={`brand-logo-container ${animated ? 'animated-logo' : ''} ${className}`} style={{ display: 'inline-flex', alignItems: 'center', gap: dim.gap, userSelect: 'none' }}>
      
      {/* SVG Emblem Graphic */}
      <div 
        className="brand-logo-emblem"
        style={{
          width: dim.icon,
          height: dim.icon,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          flexShrink: 0,
          transition: 'transform 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}
      >
        <svg 
          width={dim.icon} 
          height={dim.icon} 
          viewBox="0 0 200 200" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          style={{ width: '100%', height: '100%', overflow: 'visible' }}
        >
          <defs>
            {/* Primary Navy/Dark Gradient */}
            <linearGradient id={`${gradientId}-navy`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isAdmin ? "#1E1B4B" : "#0B192C"} />
              <stop offset="100%" stopColor={isAdmin ? "#0F172A" : "#1E3E62"} />
            </linearGradient>

            {/* Primary Electric Blue Gradient */}
            <linearGradient id={`${gradientId}-blue`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isAdmin ? "#F59E0B" : "#0088FF"} />
              <stop offset="50%" stopColor={isAdmin ? "#D97706" : "#2563EB"} />
              <stop offset="100%" stopColor={isAdmin ? "#B45309" : "#1D4ED8"} />
            </linearGradient>

            {/* Light Cyan/Sky Blue Highlight */}
            <linearGradient id={`${gradientId}-cyan`} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isAdmin ? "#FDE68A" : "#38BDF8"} />
              <stop offset="100%" stopColor={isAdmin ? "#F59E0B" : "#60A5FA"} />
            </linearGradient>

            {/* Book Pages Fill */}
            <linearGradient id={`${gradientId}-page`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F1F5F9" />
            </linearGradient>

            {/* Soft Shadow */}
            <filter id={`${gradientId}-shadow`} x1="-20%" y1="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="6" floodColor={isAdmin ? "#F59E0B" : "#2563EB"} floodOpacity="0.35" />
            </filter>
          </defs>

          {/* 1. GLOBE WIREFRAME BACKGROUND */}
          <g opacity="0.95">
            {/* Outer Globe Circle Contour */}
            <circle 
              cx="100" 
              cy="80" 
              r="62" 
              stroke={`url(#${gradientId}-navy)`} 
              strokeWidth="5.5" 
              fill="none" 
            />

            {/* Vertical Center Axis Line */}
            <line x1="100" y1="18" x2="100" y2="142" stroke={`url(#${gradientId}-navy)`} strokeWidth="3" strokeLinecap="round" opacity="0.75" />

            {/* Curved Meridians (Longitude lines) */}
            <path 
              d="M100 18 C 65 35, 65 125, 100 142" 
              stroke={`url(#${gradientId}-navy)`} 
              strokeWidth="3.5" 
              fill="none" 
              opacity="0.8" 
            />
            <path 
              d="M100 18 C 135 35, 135 125, 100 142" 
              stroke={`url(#${gradientId}-navy)`} 
              strokeWidth="3.5" 
              fill="none" 
              opacity="0.8" 
            />

            {/* Horizontal Parallels (Latitude lines) */}
            <path 
              d="M44 54 C 65 42, 135 42, 156 54" 
              stroke={`url(#${gradientId}-navy)`} 
              strokeWidth="3.5" 
              fill="none" 
              opacity="0.75" 
            />
            <path 
              d="M38 80 C 60 70, 140 70, 162 80" 
              stroke={`url(#${gradientId}-navy)`} 
              strokeWidth="3" 
              fill="none" 
              opacity="0.6" 
            />
            <path 
              d="M44 106 C 65 118, 135 118, 156 106" 
              stroke={`url(#${gradientId}-navy)`} 
              strokeWidth="3.5" 
              fill="none" 
              opacity="0.75" 
            />
          </g>

          {/* 2. STANDING BOOKS INSIDE GLOBE CENTER */}
          <g transform="translate(0, -4)">
            {/* Book 1 (Leftmost - Navy) */}
            <rect x="74" y="52" width="11" height="42" rx="2.5" fill={`url(#${gradientId}-navy)`} />
            <line x1="77" y1="58" x2="82" y2="58" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="77" y1="63" x2="82" y2="63" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

            {/* Book 2 (Center-Left - Bright Sky Blue) */}
            <rect x="87" y="57" width="10" height="37" rx="2.5" fill={`url(#${gradientId}-cyan)`} />
            <line x1="89.5" y1="63" x2="94.5" y2="63" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="89.5" y1="68" x2="94.5" y2="68" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

            {/* Book 3 (Center-Right - Navy) */}
            <rect x="99" y="54" width="11" height="40" rx="2.5" fill={`url(#${gradientId}-navy)`} />
            <line x1="102" y1="60" x2="107" y2="60" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
            <line x1="102" y1="65" x2="107" y2="65" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />

            {/* Book 4 (Rightmost - Shorter Dark Blue) */}
            <rect x="112" y="62" width="9" height="32" rx="2" fill={`url(#${gradientId}-blue)`} opacity="0.9" />
            <line x1="114" y1="67" x2="118" y2="67" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* 3. OPEN BOOK BASE */}
          <g filter={`url(#${gradientId}-shadow)`}>
            {/* Open Book Shadow Outer Cover Base */}
            <path 
              d="M100 95 C 72 80, 36 84, 26 95 V 140 C 38 128, 74 126, 100 139 C 126 126, 162 128, 174 140 V 95 C 164 84, 128 80, 100 95 Z" 
              fill={`url(#${gradientId}-navy)`} 
            />

            {/* Open Book Inner Pages (White spread) */}
            <path 
              d="M100 98 C 74 84, 40 88, 30 98 V 136 C 40 126, 74 124, 100 135 C 126 124, 160 126, 170 136 V 98 C 160 88, 126 84, 100 98 Z" 
              fill={`url(#${gradientId}-page)`} 
            />

            {/* Left Page Layer Overlay Accent */}
            <path 
              d="M100 102 C 76 89, 44 92, 35 101 V 133 C 44 124, 76 122, 100 132 Z" 
              fill="#FFFFFF" 
            />

            {/* Right Page Layer Overlay Accent */}
            <path 
              d="M100 102 C 124 89, 156 92, 165 101 V 133 C 156 124, 124 122, 100 132 Z" 
              fill="#F8FAFC" 
            />

            {/* Center Book Spine Line */}
            <line x1="100" y1="98" x2="100" y2="137" stroke={`url(#${gradientId}-navy)`} strokeWidth="3" strokeLinecap="round" />

            {/* Dangling Ribbon Bookmark at Bottom Fold */}
            <path 
              d="M93 134 V 162 L 100 155 L 107 162 V 134 Z" 
              fill={`url(#${gradientId}-blue)`} 
            />
          </g>

          {/* 4. DYNAMIC ORBITAL SWOOSH RING & SATELLITE NODE */}
          <g>
            {/* Orbital Swoosh Elliptical Arc Path */}
            <path 
              d="M20 108 C 24 70, 85 36, 170 44" 
              fill="none" 
              stroke={`url(#${gradientId}-blue)`} 
              strokeWidth="6" 
              strokeLinecap="round" 
            />

            {/* Orbital Inner Highlight Track */}
            <path 
              d="M24 106 C 28 72, 86 40, 168 46" 
              fill="none" 
              stroke={`url(#${gradientId}-cyan)`} 
              strokeWidth="2.5" 
              strokeLinecap="round" 
              opacity="0.9" 
            />

            {/* Satellite Node Sphere at Top-Right Endpoint */}
            <circle cx="168" cy="44" r="8" fill={`url(#${gradientId}-cyan)`} />
            <circle cx="168" cy="44" r="4" fill="#FFFFFF" />
          </g>
        </svg>
      </div>

      {/* Brand Text Section */}
      {showText && (
        <div style={{ display: 'flex', flexDirection: 'column', textAlign: 'left', justifyContent: 'center' }}>
          
          {/* Main App Title: BookSphere */}
          <div style={{
            fontFamily: "'Outfit', 'Plus Jakarta Sans', 'Inter', sans-serif",
            fontSize: dim.font,
            fontWeight: 800,
            letterSpacing: '-0.02em',
            lineHeight: 1,
            display: 'flex',
            alignItems: 'center'
          }}>
            <span style={{
              color: isLight ? '#FFFFFF' : isAdmin ? '#F8FAFC' : '#0B192C'
            }}>
              Book
            </span>
            <span style={{
              background: isAdmin 
                ? 'linear-gradient(135deg, #FBBF24 0%, #F59E0B 100%)'
                : isLight
                ? '#38BDF8'
                : 'linear-gradient(135deg, #0088FF 0%, #2563EB 100%)',
              WebkitBackgroundClip: isLight ? 'unset' : 'text',
              WebkitTextFillColor: isLight ? '#38BDF8' : 'transparent',
              color: isLight ? '#38BDF8' : '#2563EB'
            }}>
              Sphere
            </span>
          </div>

          {/* Subtitle / Primary Tagline: EXPLORE • LEARN • GROW */}
          {subtitle && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '3px', marginTop: '6px' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                width: '100%'
              }}>
                <div style={{
                  height: '1.5px',
                  flex: 1,
                  background: isAdmin ? 'rgba(245, 158, 11, 0.4)' : isLight ? 'rgba(255, 255, 255, 0.3)' : 'rgba(37, 99, 235, 0.35)'
                }} />
                <span style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: dim.sub,
                  fontWeight: 800,
                  letterSpacing: '0.18em',
                  color: isAdmin ? '#F59E0B' : isLight ? '#93C5FD' : '#1E3E62',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap'
                }}>
                  EXPLORE • LEARN • GROW
                </span>
                <div style={{
                  height: '1.5px',
                  flex: 1,
                  background: isAdmin ? 'rgba(245, 158, 11, 0.4)' : isLight ? 'rgba(255, 255, 255, 0.3)' : 'rgba(37, 99, 235, 0.35)'
                }} />
              </div>

              {/* Secondary Subtitle for larger sizes */}
              {(size === 'lg' || size === 'xl' || size === 'hero') && (
                <span style={{
                  fontSize: dim.sub2,
                  fontWeight: 500,
                  color: isLight ? 'rgba(255, 255, 255, 0.7)' : '#64748B',
                  letterSpacing: '0.02em',
                  marginTop: '1px'
                }}>
                  Your Digital Library, Anytime Anywhere
                </span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
