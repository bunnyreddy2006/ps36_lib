import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div style={{ textAlign: 'center', padding: '5rem 1.5rem', maxWidth: '500px', margin: '0 auto' }}>
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '80px',
        height: '80px',
        borderRadius: '24px',
        background: '#EFF6FF',
        color: '#2563EB',
        marginBottom: '1.5rem'
      }}>
        <BookOpen size={40} />
      </div>
      <h1 style={{ fontSize: '2.5rem', color: '#0F172A', marginBottom: '0.5rem' }}>404</h1>
      <h2 style={{ fontSize: '1.25rem', color: '#475569', marginBottom: '1rem' }}>Page Not Found</h2>
      <p style={{ color: '#64748B', fontSize: '0.95rem', marginBottom: '2rem' }}>
        The digital resource or location you requested does not exist or has been relocated within BookSphere Digital Library.
      </p>
      <Link to="/dashboard" className="btn btn-primary btn-lg">
        <ArrowLeft size={18} /> Return to Dashboard
      </Link>
    </div>
  );
};

export default NotFound;
