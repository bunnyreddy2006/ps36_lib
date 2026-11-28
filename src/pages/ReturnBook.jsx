import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { RotateCcw, CheckCircle2, Bookmark, ArrowRight, Calendar, AlertTriangle } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { useAuth } from '../context/AuthContext';

const ReturnBook = () => {
  const { user } = useAuth();
  const { borrows, returnBook } = useLibrary();
  const [selectedBorrowId, setSelectedBorrowId] = useState('');
  const [confirmedMessage, setConfirmedMessage] = useState(null);

  const activeBorrows = borrows.filter(
    b => b.userId === (user?.id || 'u1') && (b.status === 'BORROWED' || b.status === 'OVERDUE')
  );

  const selectedBorrowRecord = activeBorrows.find(b => b.id === selectedBorrowId);

  const handleConfirmReturn = (e) => {
    e.preventDefault();
    if (!selectedBorrowId) return;

    const record = selectedBorrowRecord;
    const success = returnBook(selectedBorrowId);
    if (success) {
      setConfirmedMessage({
        title: record?.bookTitle || 'Book',
        returnDate: new Date().toISOString().split('T')[0]
      });
      setSelectedBorrowId('');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: '800px', margin: '0 auto' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', color: '#0F172A' }}>Digital Return Desk</h1>
        <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
          Select your borrowed book below to initiate an immediate digital return and update your library quota.
        </p>
      </div>

      {confirmedMessage && (
        <div style={{
          background: '#D1FAE5',
          border: '1.5px solid #10B981',
          borderRadius: '12px',
          padding: '1.25rem',
          color: '#065F46',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '1rem'
        }}>
          <CheckCircle2 size={28} color="#059669" style={{ shrink: 0 }} />
          <div>
            <h3 style={{ fontSize: '1.1rem', color: '#065F46', marginBottom: '0.25rem' }}>Return Confirmed!</h3>
            <p style={{ fontSize: '0.9rem' }}>
              Successfully processed digital return for <strong>"{confirmedMessage.title}"</strong> on {confirmedMessage.returnDate}.
            </p>
            <div style={{ marginTop: '0.75rem' }}>
              <Link to="/my-borrows" className="btn btn-sm btn-outline" style={{ borderColor: '#059669', color: '#059669' }}>
                View Updated Loan History <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      )}

      {activeBorrows.length > 0 ? (
        <div className="card" style={{ padding: '2rem' }}>
          <form onSubmit={handleConfirmReturn}>
            <div className="form-group">
              <label className="form-label" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>
                Select Book to Return ({activeBorrows.length} Active Loans)
              </label>
              <select
                className="form-select"
                style={{ padding: '0.85rem', fontSize: '0.95rem' }}
                value={selectedBorrowId}
                onChange={(e) => setSelectedBorrowId(e.target.value)}
                required
              >
                <option value="">-- Choose a borrowed book --</option>
                {activeBorrows.map(b => (
                  <option key={b.id} value={b.id}>
                    {b.bookTitle} (Due: {b.dueDate}) {b.status === 'OVERDUE' ? '⚠️ OVERDUE' : ''}
                  </option>
                ))}
              </select>
            </div>

            {selectedBorrowRecord && (
              <div style={{
                margin: '1.5rem 0',
                padding: '1.25rem',
                background: '#F8FAFC',
                borderRadius: '12px',
                border: '1px solid #E2E8F0',
                display: 'flex',
                gap: '1.25rem',
                alignItems: 'center'
              }}>
                <img
                  src={selectedBorrowRecord.bookCover}
                  alt={selectedBorrowRecord.bookTitle}
                  style={{ width: '60px', height: '80px', borderRadius: '8px', objectFit: 'cover' }}
                />
                <div>
                  <h4 style={{ fontSize: '1.05rem', color: '#0F172A' }}>{selectedBorrowRecord.bookTitle}</h4>
                  <p style={{ fontSize: '0.85rem', color: '#64748B', margin: '2px 0 6px 0' }}>by {selectedBorrowRecord.author}</p>
                  <div style={{ display: 'flex', gap: '1rem', fontSize: '0.8rem', color: '#475569' }}>
                    <span>Borrow Date: {selectedBorrowRecord.borrowDate}</span>
                    <span style={{ color: selectedBorrowRecord.status === 'OVERDUE' ? '#DC2626' : '#2563EB', fontWeight: 600 }}>
                      Due Date: {selectedBorrowRecord.dueDate}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem', marginTop: '1.5rem' }}>
              <Link to="/my-borrows" className="btn btn-secondary">
                Cancel
              </Link>
              <button
                type="submit"
                disabled={!selectedBorrowId}
                className="btn btn-primary btn-lg"
                style={{ backgroundColor: '#059669', borderColor: '#059669' }}
              >
                <RotateCcw size={18} />
                Confirm Return Book
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="empty-state">
          <Bookmark size={48} color="#94A3B8" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.25rem', color: '#0F172A' }}>No Active Loans to Return</h3>
          <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
            All your borrowed resources are currently returned and up to date!
          </p>
          <Link to="/books" className="btn btn-primary btn-sm">
            Borrow New Books
          </Link>
        </div>
      )}
    </div>
  );
};

export default ReturnBook;
