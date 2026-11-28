import React, { useState, useMemo } from 'react';
import { Filter, RefreshCcw, BookOpen } from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import BookCard from '../components/BookCard';
import SearchBar from '../components/SearchBar';

const Books = () => {
  const { books } = useLibrary();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedAuthor, setSelectedAuthor] = useState('ALL');
  const [availabilityFilter, setAvailabilityFilter] = useState('ALL');

  // Extract unique categories and authors
  const categories = useMemo(() => {
    const cats = ['ALL', ...new Set(books.map(b => b.category))];
    return cats;
  }, [books]);

  const authors = useMemo(() => {
    const auths = ['ALL', ...new Set(books.map(b => b.author))];
    return auths;
  }, [books]);

  // Filter books based on search, category, author, availability
  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch = 
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = selectedCategory === 'ALL' || book.category === selectedCategory;
      const matchesAuthor = selectedAuthor === 'ALL' || book.author === selectedAuthor;
      
      const matchesAvailability = 
        availabilityFilter === 'ALL' ||
        (availabilityFilter === 'AVAILABLE' && book.availableCopies > 0) ||
        (availabilityFilter === 'UNAVAILABLE' && book.availableCopies === 0);

      return matchesSearch && matchesCategory && matchesAuthor && matchesAvailability;
    });
  }, [books, searchQuery, selectedCategory, selectedAuthor, availabilityFilter]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
    setSelectedAuthor('ALL');
    setAvailabilityFilter('ALL');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header Banner */}
      <div>
        <h1 style={{ fontSize: '1.75rem', color: '#0F172A' }}>Digital Library Catalog</h1>
        <p style={{ color: '#64748B', fontSize: '0.9rem' }}>
          Explore our collection of computer science, artificial intelligence, literature, and research publications.
        </p>
      </div>

      {/* Search & Filter Bar Section */}
      <div className="card" style={{ padding: '1.25rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <SearchBar
            value={searchQuery}
            onChange={setSearchQuery}
            placeholder="Search by title, author, category, or keyword..."
          />

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#64748B', fontSize: '0.85rem', fontWeight: 600 }}>
              <Filter size={16} /> Filters:
            </div>

            {/* Category Select */}
            <div style={{ flex: '1 1 180px' }}>
              <select
                className="form-select"
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="ALL">All Categories ({categories.length - 1})</option>
                {categories.filter(c => c !== 'ALL').map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Author Select */}
            <div style={{ flex: '1 1 180px' }}>
              <select
                className="form-select"
                value={selectedAuthor}
                onChange={(e) => setSelectedAuthor(e.target.value)}
              >
                <option value="ALL">All Authors</option>
                {authors.filter(a => a !== 'ALL').map(auth => (
                  <option key={auth} value={auth}>{auth}</option>
                ))}
              </select>
            </div>

            {/* Availability Filter */}
            <div style={{ flex: '1 1 150px' }}>
              <select
                className="form-select"
                value={availabilityFilter}
                onChange={(e) => setAvailabilityFilter(e.target.value)}
              >
                <option value="ALL">All Availability</option>
                <option value="AVAILABLE">Available Now</option>
                <option value="UNAVAILABLE">Currently Borrowed Out</option>
              </select>
            </div>

            {/* Reset Button */}
            <button onClick={resetFilters} className="btn btn-sm btn-secondary" style={{ height: '38px' }}>
              <RefreshCcw size={14} /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* Catalog Grid */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <span style={{ fontSize: '0.9rem', color: '#64748B', fontWeight: 500 }}>
            Showing <strong>{filteredBooks.length}</strong> of <strong>{books.length}</strong> books
          </span>
        </div>

        {filteredBooks.length > 0 ? (
          <div className="book-grid">
            {filteredBooks.map(book => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <BookOpen size={48} color="#94A3B8" style={{ marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.2rem', color: '#0F172A' }}>No books found</h3>
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '0.5rem', marginBottom: '1.25rem' }}>
              Try adjusting your search keywords or resetting your filter options.
            </p>
            <button onClick={resetFilters} className="btn btn-primary btn-sm">
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Books;
