import React from 'react';
import { Link } from 'react-router-dom';
import { 
  BookOpen, 
  Bookmark, 
  RotateCcw, 
  DollarSign, 
  Search, 
  ArrowRight,
  TrendingUp,
  Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useLibrary } from '../context/LibraryContext';
import BookCard from '../components/BookCard';

const Dashboard = () => {
  const { user } = useAuth();
  const { books, borrows, fines } = useLibrary();

  const userBorrows = borrows.filter(b => b.userId === (user?.id || 'u1'));
  const currentlyBorrowed = userBorrows.filter(b => b.status === 'BORROWED' || b.status === 'OVERDUE');
  const returnedBooks = userBorrows.filter(b => b.status === 'RETURNED');
  
  const userFines = fines.filter(f => f.userId === (user?.id || 'u1') && f.status === 'UNPAID');
  const totalOutstandingFines = userFines.reduce((acc, f) => acc + f.amount, 0);

  const availableBooksCount = books.filter(b => b.availableCopies > 0).length;

  const recentlyAddedBooks = books.slice(0, 4);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Welcome Banner */}
      <div style={{
        background: 'linear-gradient(135deg, #1E293B 0%, #0F172A 100%)',
        borderRadius: '16px',
        padding: '2rem 2.5rem',
        color: 'white',
        boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.25)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem'
      }}>
        <div>
          <div style={{ fontSize: '0.85rem', color: '#93C5FD', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Member Dashboard
          </div>
          <h1 style={{ color: 'white', fontSize: '2rem', marginTop: '0.25rem' }}>
            Welcome back, {user?.name || 'Researcher'}!
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '0.95rem', marginTop: '0.5rem', maxWidth: '560px' }}>
            Access thousands of academic books, computer science manuals, research publications, and classic literature instantly.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link to="/books" className="btn btn-primary btn-lg">
            <Search size={18} />
            Explore Library Catalog
          </Link>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#EFF6FF', color: '#2563EB' }}>
            <BookOpen size={24} />
          </div>
          <div>
            <div className="stat-val">{availableBooksCount}</div>
            <div className="stat-label">Available Books</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#FEF3C7', color: '#D97706' }}>
            <Bookmark size={24} />
          </div>
          <div>
            <div className="stat-val">{currentlyBorrowed.length}</div>
            <div className="stat-label">Currently Borrowed</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#D1FAE5', color: '#059669' }}>
            <RotateCcw size={24} />
          </div>
          <div>
            <div className="stat-val">{returnedBooks.length}</div>
            <div className="stat-label">Returned Books</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon-wrapper" style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}>
            <DollarSign size={24} />
          </div>
          <div>
            <div className="stat-val">${totalOutstandingFines.toFixed(2)}</div>
            <div className="stat-label">Outstanding Fines</div>
          </div>
        </div>
      </div>

      {/* Quick Action Navigation Grid */}
      <div>
        <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: '#0F172A' }}>Quick Actions</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
          <Link to="/books" className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', textDecoration: 'none' }}>
            <div style={{ background: '#EFF6FF', padding: '0.75rem', borderRadius: '12px', color: '#2563EB' }}>
              <Search size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#0F172A' }}>Search Books</div>
              <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Browse digital collection</div>
            </div>
          </Link>

          <Link to="/my-borrows" className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', textDecoration: 'none' }}>
            <div style={{ background: '#FEF3C7', padding: '0.75rem', borderRadius: '12px', color: '#D97706' }}>
              <Bookmark size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#0F172A' }}>My Borrows</div>
              <div style={{ fontSize: '0.8rem', color: '#64748B' }}>View due dates & history</div>
            </div>
          </Link>

          <Link to="/returns" className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', textDecoration: 'none' }}>
            <div style={{ background: '#D1FAE5', padding: '0.75rem', borderRadius: '12px', color: '#059669' }}>
              <RotateCcw size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#0F172A' }}>Return Book</div>
              <div style={{ fontSize: '0.8rem', color: '#64748B' }}>One-click book return</div>
            </div>
          </Link>

          <Link to="/fines" className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem', cursor: 'pointer', textDecoration: 'none' }}>
            <div style={{ background: '#FEE2E2', padding: '0.75rem', borderRadius: '12px', color: '#DC2626' }}>
              <DollarSign size={22} />
            </div>
            <div>
              <div style={{ fontWeight: 700, color: '#0F172A' }}>View Fines</div>
              <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Manage late fee dues</div>
            </div>
          </Link>
        </div>
      </div>

      {/* Recently Added Books Section */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem', color: '#0F172A' }}>Recently Added Books</h2>
            <p style={{ fontSize: '0.85rem', color: '#64748B' }}>Newly added research papers & editions</p>
          </div>
          <Link to="/books" className="btn btn-sm btn-outline">
            View Full Catalog <ArrowRight size={14} />
          </Link>
        </div>

        <div className="book-grid">
          {recentlyAddedBooks.map(book => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
