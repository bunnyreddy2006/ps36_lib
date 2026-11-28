import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  Bookmark, 
  RotateCcw, 
  DollarSign, 
  ShieldCheck, 
  BookPlus, 
  Users, 
  FileText 
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { user, isAdmin } = useAuth();

  if (!user) return null;

  return (
    <aside className="sidebar">
      {!isAdmin ? (
        <div>
          <div className="sidebar-section-title">User Navigation</div>
          <ul className="sidebar-menu">
            <li>
              <NavLink to="/campus" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <FileText size={18} />
                <span>Campus Services</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <LayoutDashboard size={18} />
                <span>Dashboard</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/books" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <BookOpen size={18} />
                <span>Books Catalog</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/my-borrows" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <Bookmark size={18} />
                <span>My Borrows</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/returns" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <RotateCcw size={18} />
                <span>Return Books</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/fines" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <DollarSign size={18} />
                <span>Fines & Payments</span>
              </NavLink>
            </li>
          </ul>
        </div>
      ) : (
        <div>
          <div className="sidebar-section-title" style={{ color: '#F59E0B' }}>
            <ShieldCheck size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
            Admin Navigation
          </div>
          <ul className="sidebar-menu">
            <li>
              <NavLink to="/campus" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <FileText size={18} />
                <span>Campus Services</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin" end className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <LayoutDashboard size={18} />
                <span>Admin Overview</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/books" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <BookPlus size={18} />
                <span>Manage Books</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/users" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <Users size={18} />
                <span>Manage Users</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/borrows" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <FileText size={18} />
                <span>All Borrows</span>
              </NavLink>
            </li>
            <li>
              <NavLink to="/admin/fines" className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
                <DollarSign size={18} />
                <span>Manage Fines</span>
              </NavLink>
            </li>
          </ul>

          <div style={{ marginTop: '2rem', padding: '1rem', background: '#FEF3C7', borderRadius: '8px', border: '1px solid #FCD34D' }}>
            <div style={{ fontSize: '0.8rem', fontWeight: 'bold', color: '#92400E' }}>Admin Mode Active</div>
            <div style={{ fontSize: '0.75rem', color: '#78350F', marginTop: '4px' }}>
              Full catalog management and borrowing control unlocked.
            </div>
          </div>
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
