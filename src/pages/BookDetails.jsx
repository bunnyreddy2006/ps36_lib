import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle, AlertCircle, Calendar, Hash, Award, Share2 } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';

const BookDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { books, borrowBook } = useLibrary();
  const { user } = useAuth();

  const book = books.find(b => b.id === id);

  if (!book) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 1rem' }}>
        <h2 style={{ fontSize: '1.5rem', color: '#0F172A' }}>Book Not Found</h2>
        <p style={{ color: '#64748B', margin: '0.5rem 0 1.5rem 0' }}>The requested book ID "{id}" does not exist in the catalog.</p>
        <Link to="/books" className="btn btn-primary btn-sm">
          <ArrowLeft size={16} /> Back to Catalog
        </Link>
      </div>
    );
  }

  const isAvailable = book.availableCopies > 0;

  const handleBorrow = () => {
    borrowBook(book.id, user);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '1000px', margin: '0 auto' }}>
      {/* Back Button */}
      <div>
        <button onClick={() => navigate(-1)} className="btn btn-sm btn-secondary">
          <ArrowLeft size={16} /> Back to Books
        </button>
      </div>

      {/* Main Details Card */}
      <div className="card" style={{ padding: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(250px, 320px) 1fr', gap: '2.5rem' }}>
          {/* Cover & Quick Stats Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{
              borderRadius: '16px',
              overflow: 'hidden',
              boxShadow: '0 12px 24px -6px rgba(15, 23, 42, 0.18)',
              border: '1px solid #E2E8F0',
              height: '380px',
              backgroundColor: '#F1F5F9'
            }}>
              <img
                src={book.cover}
                alt={book.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            <div className="card" style={{ padding: '1rem', background: '#F8FAFC' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.85rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Hash size={14} /> ISBN:
                  </span>
                  <span style={{ fontWeight: 600, color: '#0F172A' }}>{book.isbn || '978-0192837'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Calendar size={14} /> Published:
                  </span>
                  <span style={{ fontWeight: 600, color: '#0F172A' }}>{book.publishedYear || '2021'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#64748B', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Award size={14} /> Rating:
                  </span>
                  <span style={{ fontWeight: 700, color: '#D97706' }}>★ {book.rating || '4.8'} / 5.0</span>
                </div>
              </div>
            </div>
          </div>

          {/* Book Information Column */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ marginBottom: '0.75rem' }}>
              <span className="badge badge-borrowed" style={{ marginBottom: '0.5rem', display: 'inline-flex' }}>
                {book.category}
              </span>
              <h1 style={{ fontSize: '2rem', lineHeight: 1.25, color: '#0F172A' }}>{book.title}</h1>
              <p style={{ fontSize: '1.1rem', color: '#475569', marginTop: '0.25rem', fontWeight: 500 }}>
                by <span style={{ color: '#2563EB', fontWeight: 600 }}>{book.author}</span>
              </p>
            </div>

            {/* Availability Badge Banner */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justify: 'space-between',
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              backgroundColor: isAvailable ? '#D1FAE5' : '#FEE2E2',
              margin: '1rem 0 1.5rem 0',
              border: `1px solid ${isAvailable ? '#6EE7B7' : '#FCA5A5'}`
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                {isAvailable ? <CheckCircle size={20} color="#065F46" /> : <AlertCircle size={20} color="#991B1B" />}
                <span style={{ fontWeight: 700, color: isAvailable ? '#065F46' : '#991B1B', fontSize: '0.95rem' }}>
                  {isAvailable ? `Available to Borrow (${book.availableCopies} of ${book.totalCopies} copies in shelf)` : 'Currently Out of Stock'}
                </span>
              </div>
            </div>

            {/* Synopsis / Description */}
            <div style={{ marginBottom: '2rem' }}>
              <h3 style={{ fontSize: '1.05rem', color: '#0F172A', marginBottom: '0.5rem' }}>Overview & Synopsis</h3>
              <p style={{ color: '#475569', lineHeight: 1.7, fontSize: '0.95rem' }}>
                {book.description}
              </p>
            </div>

            {/* Action Buttons */}
            <div style={{ marginTop: 'auto', display: 'flex', gap: '1rem', paddingTop: '1.5rem', borderTop: '1px solid #E2E8F0' }}>
              <button
                onClick={handleBorrow}
                disabled={!isAvailable}
                className={`btn btn-lg ${isAvailable ? 'btn-primary' : 'btn-secondary'}`}
                style={{ flex: 1 }}
              >
                <BookOpen size={20} />
                {isAvailable ? 'Borrow Digital Copy Now' : 'Currently Unavailable'}
              </button>

              <button
                onClick={() => {
                  navigator.clipboard.writeText(window.location.href);
                  alert('Book reference link copied to clipboard!');
                }}
                className="btn btn-lg btn-secondary"
                title="Share reference link"
              >
                <Share2 size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
