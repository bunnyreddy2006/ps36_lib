import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, RotateCcw, Calendar, CheckCircle, AlertTriangle, Clock, ArrowRight } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { useAuth } from '../context/AuthContext';

const MyBorrows = () => {
  const { user } = useAuth();
  const { borrows, returnBook } = useLibrary();
  const [filterTab, setFilterTab] = useState('ALL'); // ALL, ACTIVE, RETURNED

  const userBorrows = borrows.filter(b => b.userId === (user?.id || 'u1'));

  const filteredBorrows = userBorrows.filter(b => {
    if (filterTab === 'ACTIVE') return b.status === 'BORROWED' || b.status === 'OVERDUE';
    if (filterTab === 'RETURNED') return b.status === 'RETURNED';
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#0F172A' }}>My Borrowed Resources</h1>
          <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
            Track active loans, return due dates, and borrowing transaction history.
          </p>
        </div>

        <Link to="/returns" className="btn btn-primary btn-sm">
          <RotateCcw size={16} /> Dedicated Return Desk
        </Link>
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: '0.5rem', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.75rem' }}>
        <button
          onClick={() => setFilterTab('ALL')}
          className={`btn btn-sm ${filterTab === 'ALL' ? 'btn-primary' : 'btn-secondary'}`}
        >
          All Borrows ({userBorrows.length})
        </button>
        <button
          onClick={() => setFilterTab('ACTIVE')}
          className={`btn btn-sm ${filterTab === 'ACTIVE' ? 'btn-primary' : 'btn-secondary'}`}
        >
          Active Loans ({userBorrows.filter(b => b.status !== 'RETURNED').length})
        </button>
        <button
          onClick={() => setFilterTab('RETURNED')}
          className={`btn btn-sm ${filterTab === 'RETURNED' ? 'btn-primary' : 'btn-secondary'}`}
        >
          Returned History ({userBorrows.filter(b => b.status === 'RETURNED').length})
        </button>
      </div>

      {/* Borrows Table */}
      {filteredBorrows.length > 0 ? (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Resource Info</th>
                <th>Borrow Date</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredBorrows.map(borrow => {
                const isActive = borrow.status === 'BORROWED' || borrow.status === 'OVERDUE';
                const isOverdue = borrow.status === 'OVERDUE';

                return (
                  <tr key={borrow.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                        <img
                          src={borrow.bookCover || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80'}
                          alt={borrow.bookTitle}
                          style={{ width: '42px', height: '56px', borderRadius: '6px', objectFit: 'cover' }}
                        />
                        <div>
                          <Link to={`/books/${borrow.bookId}`} style={{ fontWeight: 700, color: '#0F172A', display: 'block' }}>
                            {borrow.bookTitle}
                          </Link>
                          <span style={{ fontSize: '0.8rem', color: '#64748B' }}>by {borrow.author}</span>
                        </div>
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: '#475569' }}>
                        <Calendar size={14} color="#94A3B8" /> {borrow.borrowDate}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: isOverdue ? '#DC2626' : '#475569', fontWeight: isOverdue ? 700 : 400 }}>
                        <Clock size={14} color={isOverdue ? '#DC2626' : '#94A3B8'} /> {borrow.dueDate}
                      </div>
                    </td>
                    <td>
                      {borrow.returnDate ? (
                        <span style={{ color: '#059669', fontWeight: 600 }}>{borrow.returnDate}</span>
                      ) : (
                        <span style={{ color: '#94A3B8', fontStyle: 'italic' }}>Pending</span>
                      )}
                    </td>
                    <td>
                      <span className={`badge ${
                        borrow.status === 'RETURNED'
                          ? 'badge-returned'
                          : borrow.status === 'OVERDUE'
                          ? 'badge-overdue'
                          : 'badge-borrowed'
                      }`}>
                        {borrow.status === 'RETURNED' && <CheckCircle size={12} />}
                        {borrow.status === 'OVERDUE' && <AlertTriangle size={12} />}
                        {borrow.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      {isActive ? (
                        <button
                          onClick={() => returnBook(borrow.id)}
                          className="btn btn-sm btn-outline"
                          style={{ borderColor: '#059669', color: '#059669' }}
                        >
                          <RotateCcw size={14} /> Return Book
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Completed</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">
          <Bookmark size={48} color="#94A3B8" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.2rem', color: '#0F172A' }}>No borrow records found</h3>
          <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
            You have no borrowing activity under this tab. Explore our catalog to borrow books.
          </p>
          <Link to="/books" className="btn btn-primary btn-sm">
            Browse Books Catalog <ArrowRight size={16} />
          </Link>
        </div>
      )}
    </div>
  );
};

export default MyBorrows;
