import React from 'react';
import BrandLogo from './BrandLogo';

const Loading = ({ text = "Loading library resources..." }) => {
  return (
    <div className="spinner-container" style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '3rem 1.5rem',
      gap: '1rem'
    }}>
      <BrandLogo size="md" showText={false} animated={true} />
      <div className="spinner" style={{ marginTop: '-0.5rem' }}></div>
      <p style={{ color: '#64748B', fontSize: '0.9rem', fontWeight: 500 }}>{text}</p>
    </div>
  );
};

export default Loading;
