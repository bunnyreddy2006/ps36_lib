import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle, AlertCircle, Eye } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { useAuth } from '../context/AuthContext';

const BookCard = ({ book }) => {
  const { borrowBook } = useLibrary();
  const { user } = useAuth();

  const isAvailable = book.availableCopies > 0;

  const handleBorrow = (e) => {
    e.preventDefault();
    e.stopPropagation();
    borrowBook(book.id, user);
  };

  return (
    <div className="book-card">
      <div className="book-cover-container">
        <img
          src={book.cover || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80'}
          alt={book.title}
          className="book-cover-img"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80';
          }}
        />
        <span className="book-category-tag">{book.category}</span>
      </div>

      <div className="book-card-body">
        <h3 className="book-title" title={book.title}>{book.title}</h3>
        <p className="book-author">by {book.author}</p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <span className={`badge ${isAvailable ? 'badge-available' : 'badge-unavailable'}`}>
            {isAvailable ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
            {isAvailable ? `${book.availableCopies} Available` : 'Out of Stock'}
          </span>
          <span style={{ fontSize: '0.8rem', color: '#64748B', fontWeight: 500 }}>
            ★ {book.rating || '4.8'}
          </span>
        </div>

        <div className="book-card-actions">
          <Link to={`/books/${book.id}`} className="btn btn-sm btn-secondary" style={{ flex: 1 }}>
            <Eye size={14} />
            Details
          </Link>

          <button
            onClick={handleBorrow}
            disabled={!isAvailable}
            className={`btn btn-sm ${isAvailable ? 'btn-primary' : 'btn-secondary'}`}
            style={{ flex: 1 }}
          >
            <BookOpen size={14} />
            {isAvailable ? 'Borrow' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
