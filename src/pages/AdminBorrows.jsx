import React from 'react';
import { FileText, RotateCcw, CheckCircle, AlertTriangle } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

const AdminBorrows = () => {
  const { borrows, returnBook } = useLibrary();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <div>
        <h1 style={{ fontSize: '1.75rem', color: '#0F172A' }}>Global Library Borrowings</h1>
        <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
          Comprehensive monitor of all past and active book loans across all registered readers.
        </p>
      </div>

      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Borrow ID</th>
              <th>Member Name</th>
              <th>Book Title</th>
              <th>Borrow Date</th>
              <th>Due Date</th>
              <th>Return Date</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Admin Action</th>
            </tr>
          </thead>
          <tbody>
            {borrows.map(b => (
              <tr key={b.id}>
                <td><span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{b.id}</span></td>
                <td><span style={{ fontWeight: 600, color: '#0F172A' }}>{b.userName}</span></td>
                <td>{b.bookTitle}</td>
                <td>{b.borrowDate}</td>
                <td>{b.dueDate}</td>
                <td>{b.returnDate || '-'}</td>
                <td>
                  <span className={`badge ${
                    b.status === 'RETURNED'
                      ? 'badge-returned'
                      : b.status === 'OVERDUE'
                      ? 'badge-overdue'
                      : 'badge-borrowed'
                  }`}>
                    {b.status}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  {b.status !== 'RETURNED' ? (
                    <button
                      onClick={() => returnBook(b.id)}
                      className="btn btn-sm btn-outline"
                      style={{ borderColor: '#059669', color: '#059669' }}
                    >
                      <RotateCcw size={14} /> Force Return
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: '#94A3B8' }}>Returned</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminBorrows;
