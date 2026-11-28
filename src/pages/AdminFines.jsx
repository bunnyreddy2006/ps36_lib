import React from 'react';
import { DollarSign, CheckCircle2, AlertCircle, CreditCard } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

const AdminFines = () => {
  const { fines, payFine } = useLibrary();

  const totalFines = fines.reduce((acc, f) => acc + f.amount, 0);
  const totalUnpaid = fines.filter(f => f.status === 'UNPAID').reduce((acc, f) => acc + f.amount, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#0F172A' }}>Global Fine Ledger</h1>
          <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
            System-wide tracking of late return fines and payment collection status.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem' }}>
          <div className="card" style={{ padding: '0.65rem 1.25rem', background: '#FEF3C7', borderColor: '#FCD34D' }}>
            <div style={{ fontSize: '0.75rem', color: '#92400E', fontWeight: 700 }}>Total Issued</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#B45309' }}>${totalFines.toFixed(2)}</div>
          </div>
          <div className="card" style={{ padding: '0.65rem 1.25rem', background: '#FEF2F2', borderColor: '#FCA5A5' }}>
            <div style={{ fontSize: '0.75rem', color: '#991B1B', fontWeight: 700 }}>Total Unpaid</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#DC2626' }}>${totalUnpaid.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Fine ID</th>
              <th>Member Name</th>
              <th>Book Title</th>
              <th>Due Date</th>
              <th>Late Days</th>
              <th>Amount</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Admin Action</th>
            </tr>
          </thead>
          <tbody>
            {fines.map(fine => (
              <tr key={fine.id}>
                <td><span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{fine.id}</span></td>
                <td><span style={{ fontWeight: 600, color: '#0F172A' }}>{fine.userName}</span></td>
                <td>{fine.bookTitle}</td>
                <td>{fine.dueDate}</td>
                <td><span style={{ fontWeight: 600, color: '#DC2626' }}>+{fine.lateDays} d</span></td>
                <td><span style={{ fontWeight: 800 }}>${fine.amount.toFixed(2)}</span></td>
                <td>
                  <span className={`badge ${fine.status === 'PAID' ? 'badge-returned' : 'badge-unavailable'}`}>
                    {fine.status}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  {fine.status === 'UNPAID' ? (
                    <button
                      onClick={() => payFine(fine.id)}
                      className="btn btn-sm btn-secondary"
                      style={{ color: '#059669' }}
                    >
                      <CreditCard size={14} /> Mark as Paid
                    </button>
                  ) : (
                    <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 600 }}>Settled</span>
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

export default AdminFines;
