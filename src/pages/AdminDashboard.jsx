import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Users, 
  Bookmark, 
  DollarSign, 
  ShieldCheck, 
  Plus, 
  FileText, 
  TrendingUp,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';

const AdminDashboard = () => {
  const { books, borrows, fines, users } = useLibrary();

  const totalBooks = books.length;
  const availableBooks = books.filter(b => b.availableCopies > 0).length;
  const activeBorrows = borrows.filter(b => b.status === 'BORROWED' || b.status === 'OVERDUE').length;
  const totalUsers = users.length;
  const totalFinesAmount = fines.reduce((sum, f) => sum + (f.status === 'UNPAID' ? f.amount : 0), 0);

  const recentBorrows = borrows.slice(0, 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Admin Header */}
      <div style={{
        background: 'linear-gradient(135deg, #0F172A 0%, #1E293B 100%)',
        borderRadius: '16px',
        padding: '2rem',
        color: 'white',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.3)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1rem'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F59E0B', fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase' }}>
            <ShieldCheck size={16} /> Admin Operations Control Center
          </div>
          <h1 style={{ color: 'white', fontSize: '2rem', marginTop: '0.25rem' }}>
            System Analytics Overview
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '0.9rem', marginTop: '0.5rem' }}>
            Monitor digital book circulation, registered users, and outstanding library fines.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link to="/admin/books" className="btn btn-primary btn-lg">
            <Plus size={18} /> Manage & Add Books
          </Link>
        </div>
      </div>

      {/* Admin Stat Metric Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.25rem' }}>
        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>
            <BookOpen size={24} />
          </div>
          <div>
            <div className="stat-val">{totalBooks}</div>
            <div className="stat-label">Total Titles</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
            <CheckCircle size={24} />
          </div>
          <div>
            <div className="stat-val">{availableBooks}</div>
            <div className="stat-label">Available Titles</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
            <Bookmark size={24} />
          </div>
          <div>
            <div className="stat-val">{activeBorrows}</div>
            <div className="stat-label">Active Borrows</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#F3E8FF', color: '#7E22CE' }}>
            <Users size={24} />
          </div>
          <div>
            <div className="stat-val">{totalUsers}</div>
            <div className="stat-label">Total Users</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <div className="stat-val">${totalFinesAmount.toFixed(2)}</div>
            <div className="stat-label">Total Unpaid Fines</div>
          </div>
        </div>
      </div>

      {/* Recent Borrowing Activity */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.25rem', color: '#0F172A' }}>Recent Borrowing Activity</h2>
          <Link to="/admin/borrows" className="btn btn-sm btn-secondary">
            View All Borrows
          </Link>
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
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {recentBorrows.map(borrow => (
                <tr key={borrow.id}>
                  <td><span style={{ fontFamily: 'monospace', fontWeight: 600 }}>{borrow.id}</span></td>
                  <td><span style={{ fontWeight: 600, color: '#0F172A' }}>{borrow.userName}</span></td>
                  <td>{borrow.bookTitle}</td>
                  <td>{borrow.borrowDate}</td>
                  <td>{borrow.dueDate}</td>
                  <td>
                    <span className={`badge ${
                      borrow.status === 'RETURNED'
                        ? 'badge-returned'
                        : borrow.status === 'OVERDUE'
                        ? 'badge-overdue'
                        : 'badge-borrowed'
                    }`}>
                      {borrow.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
