import React from 'react';
import { BookOpen, ShieldCheck, Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', color: 'white', fontSize: '1.2rem', fontWeight: 800, fontFamily: 'Outfit, sans-serif' }}>
            <BookOpen size={20} color="#3B82F6" />
            <span>BOOKSPHERE DIGITAL LIBRARY</span>
          </div>
          <p style={{ color: '#94A3B8', fontSize: '0.85rem', marginTop: '0.5rem', maxWidth: '380px' }}>
            Explore • Learn • Grow — Your state-of-the-art digital library platform for seamless book search, instant borrowing, automated returns, and catalog management.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '3rem', flexWrap: 'wrap' }}>
          <div>
            <h4 style={{ color: '#E2E8F0', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>Platform</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem' }}>
              <li><a href="/books" style={{ color: '#94A3B8' }}>Digital Catalog</a></li>
              <li><a href="/my-borrows" style={{ color: '#94A3B8' }}>My Borrows</a></li>
              <li><a href="/returns" style={{ color: '#94A3B8' }}>Return Desk</a></li>
              <li><a href="/fines" style={{ color: '#94A3B8' }}>Fine Payment</a></li>
            </ul>
          </div>
          <div>
            <h4 style={{ color: '#E2E8F0', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.75rem' }}>System Spec</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.85rem', color: '#94A3B8' }}>
              <li>Frontend Ready for REST API</li>
              <li>Spring Boot Microservices Spec</li>
              <li>React 18 & Vite SPA</li>
              <li>Role-Based Access Control</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>&copy; {new Date().getFullYear()} BookSphere Digital Library Platform. All rights reserved.</span>
        <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#94A3B8' }}>
          Your Digital Library, Anytime Anywhere
        </span>
      </div>
    </footer>
  );
};

export default Footer;
