import React, { useState } from 'react';
import { 
  ShieldCheck, 
  UserCheck, 
  Trash2, 
  UserPlus, 
  Search, 
  X, 
  AlertTriangle, 
  Mail,
  User,
  UserX
} from 'lucide-react';
import { useLibrary } from '../context/LibraryContext';
import { useAuth } from '../context/AuthContext';

const AdminUsers = () => {
  const { users, deleteUser, addUser } = useLibrary();
  const { user: currentUser } = useAuth();

  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('ALL');

  // Confirmation Modal State for User Deletion
  const [userToDelete, setUserToDelete] = useState(null);

  // Add Member Modal State
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    role: 'USER'
  });
  const [addError, setAddError] = useState('');

  // Filter logic
  const filteredUsers = users.filter(u => {
    const matchesSearch = 
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.username.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesRole = roleFilter === 'ALL' || u.role === roleFilter;

    return matchesSearch && matchesRole;
  });

  const handleDeleteConfirm = () => {
    if (!userToDelete) return;
    deleteUser(userToDelete.id, currentUser?.id);
    setUserToDelete(null);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email) {
      setAddError('Please enter member name and email address.');
      return;
    }
    setAddError('');
    addUser(formData);
    setShowAddModal(false);
    setFormData({ name: '', email: '', username: '', role: 'USER' });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Header & Main Control Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{ fontSize: '1.75rem', color: '#0F172A', fontWeight: 800 }}>Registered Library Members</h1>
          <p style={{ color: '#64748B', fontSize: '0.9rem', marginTop: '0.2rem' }}>
            Overview of member user accounts, roles, membership registration, and administrative account controls.
          </p>
        </div>

        <button 
          onClick={() => setShowAddModal(true)} 
          className="btn btn-primary"
          style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', boxShadow: '0 4px 12px rgba(37, 99, 235, 0.25)' }}
        >
          <UserPlus size={18} />
          <span>Add New Member</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="card" style={{ padding: '1rem 1.25rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        {/* Search Input */}
        <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
          <input
            type="text"
            className="form-input"
            placeholder="Search members by name, email, or @username..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ paddingLeft: '2.5rem' }}
          />
          <Search size={18} color="#94A3B8" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')} 
              style={{ position: 'absolute', right: '0.75rem', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8' }}
            >
              <X size={16} />
            </button>
          )}
        </div>

        {/* Role Filter Tabs */}
        <div style={{ display: 'flex', gap: '0.5rem', background: '#F1F5F9', padding: '0.25rem', borderRadius: '10px' }}>
          {['ALL', 'USER', 'ADMIN'].map(role => (
            <button
              key={role}
              onClick={() => setRoleFilter(role)}
              style={{
                border: 'none',
                padding: '0.4rem 0.85rem',
                borderRadius: '8px',
                fontSize: '0.8rem',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                backgroundColor: roleFilter === role ? '#FFFFFF' : 'transparent',
                color: roleFilter === role ? '#0F172A' : '#64748B',
                boxShadow: roleFilter === role ? '0 1px 3px rgba(0,0,0,0.1)' : 'none'
              }}
            >
              {role === 'ALL' ? 'All Roles' : role === 'ADMIN' ? 'Admins Only' : 'Users Only'}
            </button>
          ))}
        </div>
      </div>

      {/* Members Table */}
      <div className="table-responsive">
        <table className="custom-table">
          <thead>
            <tr>
              <th>Member Name</th>
              <th>Email Address</th>
              <th>Role</th>
              <th>Joined Date</th>
              <th>Active Borrows</th>
              <th>Outstanding Fines</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="8" style={{ textAlign: 'center', padding: '3rem 1rem', color: '#64748B' }}>
                  <UserX size={40} color="#CBD5E1" style={{ marginBottom: '0.5rem' }} />
                  <div style={{ fontWeight: 600, fontSize: '1rem', color: '#475569' }}>No library members found</div>
                  <div style={{ fontSize: '0.85rem', color: '#94A3B8' }}>Try adjusting your search query or role filter.</div>
                </td>
              </tr>
            ) : (
              filteredUsers.map(u => {
                const isCurrentAdmin = u.id === currentUser?.id || u.role === 'ADMIN';

                return (
                  <tr key={u.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                        <div className="user-avatar" style={{ 
                          width: '36px', 
                          height: '36px', 
                          fontWeight: 700,
                          background: u.role === 'ADMIN' ? 'linear-gradient(135deg, #F59E0B, #D97706)' : 'linear-gradient(135deg, #3B82F6, #1D4ED8)'
                        }}>
                          {u.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <div style={{ fontWeight: 700, color: '#0F172A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                            {u.name}
                            {u.id === currentUser?.id && (
                              <span style={{ fontSize: '0.65rem', background: '#DBEAFE', color: '#1E40AF', padding: '1px 6px', borderRadius: '4px', fontWeight: 800 }}>YOU</span>
                            )}
                          </div>
                          <span style={{ fontSize: '0.75rem', color: '#94A3B8' }}>@{u.username}</span>
                        </div>
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem', color: '#334155' }}>{u.email}</td>
                    <td>
                      <span className={`badge ${u.role === 'ADMIN' ? 'badge-overdue' : 'badge-borrowed'}`}>
                        {u.role === 'ADMIN' ? <ShieldCheck size={12} /> : <UserCheck size={12} />}
                        {u.role}
                      </span>
                    </td>
                    <td>{u.membershipDate || '2024-01-15'}</td>
                    <td><span style={{ fontWeight: 600 }}>{u.activeBorrows || 0}</span></td>
                    <td>
                      <span style={{ fontWeight: 700, color: (u.totalFines || 0) > 0 ? '#DC2626' : '#059669' }}>
                        ${(u.totalFines || 0).toFixed(2)}
                      </span>
                    </td>
                    <td>
                      <span className="badge badge-returned">{u.status || 'ACTIVE'}</span>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button
                        onClick={() => setUserToDelete(u)}
                        disabled={isCurrentAdmin}
                        className="btn btn-sm btn-danger"
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          padding: '0.35rem 0.75rem',
                          opacity: isCurrentAdmin ? 0.45 : 1,
                          cursor: isCurrentAdmin ? 'not-allowed' : 'pointer'
                        }}
                        title={isCurrentAdmin ? "Cannot delete administrative account" : `Remove ${u.name} from system`}
                      >
                        <Trash2 size={14} />
                        <span>Remove</span>
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* CONFIRM DELETE MODAL */}
      {userToDelete && (
        <div 
          className="loading-screen-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div style={{
            background: '#FFFFFF',
            borderRadius: '20px',
            maxWidth: '440px',
            width: '100%',
            padding: '2rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
            textAlign: 'center',
            position: 'relative'
          }}>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              background: '#FEE2E2',
              color: '#DC2626',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.25rem'
            }}>
              <AlertTriangle size={28} />
            </div>

            <h3 style={{ fontSize: '1.35rem', color: '#0F172A', fontWeight: 800, marginBottom: '0.5rem' }}>
              Remove Member Account?
            </h3>
            
            <p style={{ color: '#64748B', fontSize: '0.9rem', marginBottom: '1.25rem', lineHeight: 1.5 }}>
              Are you sure you want to remove <strong style={{ color: '#0F172A' }}>{userToDelete.name}</strong> (<span style={{ color: '#2563EB' }}>@{userToDelete.username}</span>) from BookSphere Digital Library?
            </p>

            {(userToDelete.activeBorrows > 0 || userToDelete.totalFines > 0) && (
              <div style={{
                background: '#FEF2F2',
                border: '1px solid #FCA5A5',
                borderRadius: '10px',
                padding: '0.75rem 1rem',
                fontSize: '0.8rem',
                color: '#991B1B',
                textAlign: 'left',
                marginBottom: '1.25rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem'
              }}>
                <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <strong>Notice:</strong> Member currently has {userToDelete.activeBorrows || 0} active borrow(s) and ${(userToDelete.totalFines || 0).toFixed(2)} in fines. Removing will revoke system access.
                </div>
              </div>
            )}

            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center' }}>
              <button 
                onClick={() => setUserToDelete(null)}
                className="btn btn-secondary"
                style={{ flex: 1 }}
              >
                Cancel
              </button>
              <button 
                onClick={handleDeleteConfirm}
                className="btn btn-danger"
                style={{ flex: 1 }}
              >
                Confirm Remove
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ADD MEMBER MODAL */}
      {showAddModal && (
        <div 
          className="loading-screen-overlay"
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            background: 'rgba(15, 23, 42, 0.75)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem'
          }}
        >
          <div style={{
            background: '#FFFFFF',
            borderRadius: '20px',
            maxWidth: '460px',
            width: '100%',
            padding: '2rem',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.35)',
            position: 'relative'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.25rem', color: '#0F172A', fontWeight: 800 }}>Register New Member</h3>
              <button onClick={() => setShowAddModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94A3B8' }}>
                <X size={20} />
              </button>
            </div>

            {addError && (
              <div style={{ background: '#FEE2E2', border: '1px solid #FCA5A5', color: '#991B1B', padding: '0.65rem 0.85rem', borderRadius: '8px', fontSize: '0.85rem', marginBottom: '1rem' }}>
                {addError}
              </div>
            )}

            <form onSubmit={handleAddSubmit}>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g. Marcus Vance"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    style={{ paddingLeft: '2.5rem' }}
                  />
                  <User size={18} color="#94A3B8" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    className="form-input"
                    placeholder="marcus.vance@booksphere.org"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ paddingLeft: '2.5rem' }}
                  />
                  <Mail size={18} color="#94A3B8" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Username (Optional)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="marcusv"
                  value={formData.username}
                  onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Account Role</label>
                <select
                  className="form-input"
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                >
                  <option value="USER">USER (Standard Member)</option>
                  <option value="ADMIN">ADMIN (Library Administrator)</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <button type="button" onClick={() => setShowAddModal(false)} className="btn btn-secondary" style={{ flex: 1 }}>
                  Cancel
                </button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                  <UserPlus size={16} /> Save Member
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminUsers;
