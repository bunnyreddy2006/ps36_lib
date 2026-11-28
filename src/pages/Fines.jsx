import React from 'react';
import { DollarSign, CheckCircle2, AlertCircle, CreditCard, ShieldCheck } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { useAuth } from '../context/AuthContext';

const Fines = () => {
  const { user } = useAuth();
  const { fines, payFine } = useLibrary();

  const userFines = fines.filter(f => f.userId === (user?.id || 'u1'));
  const totalOutstanding = userFines.filter(f => f.status === 'UNPAID').reduce((acc, f) => acc + f.amount, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#0F172A' }}>Fines & Payment Management</h1>
          <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
            Review late return dues, payment history, and fee breakdown.
          </p>
        </div>

        <div className="card" style={{ padding: '0.85rem 1.5rem', background: '#FEF2F2', borderColor: '#FCA5A5', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div>
            <div style={{ fontSize: '0.75rem', color: '#991B1B', fontWeight: 700, textTransform: 'uppercase' }}>Total Unpaid Dues</div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#DC2626' }}>${totalOutstanding.toFixed(2)}</div>
          </div>
          <DollarSign size={32} color="#DC2626" />
        </div>
      </div>

      {/* Fines Table */}
      {userFines.length > 0 ? (
        <div className="table-responsive">
          <table className="custom-table">
            <thead>
              <tr>
                <th>Borrow ID</th>
                <th>Resource Book</th>
                <th>Due Date</th>
                <th>Return Date</th>
                <th>Late Days</th>
                <th>Fine Amount</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {userFines.map(fine => {
                const isPaid = fine.status === 'PAID';
                return (
                  <tr key={fine.id}>
                    <td>
                      <span style={{ fontFamily: 'monospace', fontWeight: 600, color: '#475569' }}>{fine.borrowId}</span>
                    </td>
                    <td>
                      <span style={{ fontWeight: 700, color: '#0F172A' }}>{fine.bookTitle}</span>
                    </td>
                    <td>{fine.dueDate}</td>
                    <td>{fine.returnDate}</td>
                    <td>
                      <span style={{ fontWeight: 600, color: '#DC2626' }}>+{fine.lateDays} Days</span>
                    </td>
                    <td>
                      <span style={{ fontSize: '1rem', fontWeight: 800, color: '#0F172A' }}>
                        ${fine.amount.toFixed(2)}
                      </span>
                    </td>
                    <td>
                      <span className={`badge ${isPaid ? 'badge-returned' : 'badge-unavailable'}`}>
                        {isPaid ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                        {fine.status}
                      </span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      {!isPaid ? (
                        <button
                          onClick={() => payFine(fine.id)}
                          className="btn btn-sm btn-primary"
                          style={{ backgroundColor: '#10B981', borderColor: '#10B981' }}
                        >
                          <CreditCard size={14} /> Pay ${fine.amount.toFixed(2)}
                        </button>
                      ) : (
                        <span style={{ fontSize: '0.8rem', color: '#059669', fontWeight: 600 }}>Cleared</span>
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
          <ShieldCheck size={48} color="#10B981" style={{ marginBottom: '1rem' }} />
          <h3 style={{ fontSize: '1.25rem', color: '#0F172A' }}>No Fine Records Found</h3>
          <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            You have a pristine borrowing record with zero outstanding late fines!
          </p>
        </div>
      )}
    </div>
  );
};

export default Fines;
