import React from 'react';
import { Search, X } from 'lucide-react';

const SearchBar = ({ value, onChange, placeholder = "Search by title, author, or keyword..." }) => {
  return (
    <div className="search-bar-container">
      <Search size={18} color="#64748B" style={{ marginLeft: '4px' }} />
      <input
        type="text"
        className="search-input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{ background: 'none', border: 'none', color: '#94A3B8', padding: '4px' }}
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
