import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, X, CheckCircle, AlertCircle, Eye } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import SearchBar from '../components/SearchBar';

const ManageBooks = () => {
  const { books, addBook, updateBook, deleteBook } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBookId, setEditingBookId] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    category: 'Computer Science',
    description: '',
    cover: '',
    totalCopies: 3,
    availableCopies: 3
  });

  const filteredBooks = books.filter(b =>
    b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
    b.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const openAddModal = () => {
    setEditingBookId(null);
    setFormData({
      title: '',
      author: '',
      category: 'Computer Science',
      description: '',
      cover: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
      totalCopies: 3,
      availableCopies: 3
    });
    setIsModalOpen(true);
  };

  const openEditModal = (book) => {
    setEditingBookId(book.id);
    setFormData({
      title: book.title,
      author: book.author,
      category: book.category,
      description: book.description,
      cover: book.cover,
      totalCopies: book.totalCopies,
      availableCopies: book.availableCopies
    });
    setIsModalOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.author) {
      alert('Title and Author are required.');
      return;
    }

    if (editingBookId) {
      updateBook(editingBookId, formData);
    } else {
      addBook(formData);
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id, title) => {
    if (window.confirm(`Are you sure you want to delete "${title}" from the digital library catalog?`)) {
      deleteBook(id);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#0F172A' }}>Manage Library Books</h1>
          <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
            Add, update, or remove digital books from the central catalog inventory.
          </p>
        </div>

        <button onClick={openAddModal} className="btn btn-primary btn-lg">
          <Plus size={18} /> Add New Book
        </button>
      </div>

      {/* Search Bar */}
      <div className="card" style={{ padding: '1rem' }}>
        <SearchBar
          value={searchQuery}
          onChange={setSearchQuery}
          placeholder="Filter managed books by title, author, or category..."
        />
      </div>

      {/* Books Table */}
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Book Title & Cover</th>
              <th>Author</th>
              <th>Category</th>
              <th>Copies (Avail / Total)</th>
              <th>Availability</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredBooks.map(book => {
              const isAvail = book.availableCopies > 0;
              return (
                <tr key={book.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                      <img
                        src={book.cover}
                        alt={book.title}
                        style={{ width: '40px', height: '54px', borderRadius: '6px', objectFit: 'cover' }}
                      />
                      <div>
                        <div style={{ fontWeight: 700, color: '#0F172A' }}>{book.title}</div>
                        <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>ISBN: {book.isbn || 'N/A'}</span>
                      </div>
                    </div>
                  </td>
                  <td>{book.author}</td>
                  <td><span className="badge badge-borrowed">{book.category}</span></td>
                  <td>
                    <span style={{ fontWeight: 600 }}>{book.availableCopies} / {book.totalCopies}</span>
                  </td>
                  <td>
                    <span className={`badge ${isAvail ? 'badge-available' : 'badge-unavailable'}`}>
                      {isAvail ? <CheckCircle size={12} /> : <AlertCircle size={12} />}
                      {isAvail ? 'Available' : 'Out of Stock'}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.4rem' }}>
                      <button
                        onClick={() => openEditModal(book)}
                        className="btn btn-sm btn-secondary"
                        title="Edit book details"
                      >
                        <Edit size={14} color="#2563EB" /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(book.id, book.title)}
                        className="btn btn-sm btn-secondary"
                        style={{ color: '#EF4444' }}
                        title="Delete book"
                      >
                        <Trash2 size={14} /> Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add / Edit Book Modal Form */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={() => setIsModalOpen(false)}>
          <div className="modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3 style={{ fontSize: '1.25rem', color: '#0F172A' }}>
                {editingBookId ? 'Edit Book Specifications' : 'Add New Book to Catalog'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}>
                <X size={20} color="#64748B" />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Book Title *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter book title"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Author Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="Enter author name"
                    value={formData.author}
                    onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                    required
                  />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Category</label>
                    <select
                      className="form-select"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      <option value="Computer Science">Computer Science</option>
                      <option value="Artificial Intelligence">Artificial Intelligence</option>
                      <option value="Data Science">Data Science</option>
                      <option value="Literature">Literature</option>
                      <option value="Research">Research</option>
                      <option value="Engineering">Engineering</option>
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Cover Image URL</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="https://images.unsplash.com/..."
                      value={formData.cover}
                      onChange={(e) => setFormData({ ...formData, cover: e.target.value })}
                    />
                  </div>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Total Copies</label>
                    <input
                      type="number"
                      min="1"
                      className="form-input"
                      value={formData.totalCopies}
                      onChange={(e) => setFormData({ ...formData, totalCopies: parseInt(e.target.value) || 1 })}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Available Copies</label>
                    <input
                      type="number"
                      min="0"
                      className="form-input"
                      value={formData.availableCopies}
                      onChange={(e) => setFormData({ ...formData, availableCopies: parseInt(e.target.value) || 0 })}
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description / Synopsis</label>
                  <textarea
                    className="form-textarea"
                    placeholder="Provide a detailed summary of the book content..."
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  />
                </div>
              </div>

              <div className="modal-footer">
                <button type="button" onClick={() => setIsModalOpen(false)} className="btn btn-secondary">
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingBookId ? 'Save Changes' : 'Create Book Entry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ManageBooks;
