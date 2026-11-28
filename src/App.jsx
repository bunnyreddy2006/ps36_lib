import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { LibraryProvider } from './context/LibraryContext';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// Pages
import Login from './pages/Login';
import AdminLogin from './pages/AdminLogin';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Books from './pages/Books';
import BookDetails from './pages/BookDetails';
import MyBorrows from './pages/MyBorrows';
import ReturnBook from './pages/ReturnBook';
import Fines from './pages/Fines';
import AdminDashboard from './pages/AdminDashboard';
import ManageBooks from './pages/ManageBooks';
import AdminUsers from './pages/AdminUsers';
import AdminBorrows from './pages/AdminBorrows';
import AdminFines from './pages/AdminFines';
import CampusManagement from './pages/CampusManagement';
import NotFound from './pages/NotFound';

// Layout wrapper for authenticated pages
const AppLayout = ({ children }) => {
  const { user } = useAuth();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="app-container">
      <Navbar />
      <div className="main-layout">
        <Sidebar />
        <main className="content-body">
          {children}
        </main>
      </div>
      <Footer />
    </div>
  );
};

function AppRoutes() {
  return (
    <Routes>
      {/* Root redirect to /campus */}
      <Route path="/" element={<Navigate to="/campus" replace />} />

      {/* Public Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/register" element={<Register />} />

      {/* Campus Microservices Main Route */}
      <Route path="/campus" element={<AppLayout><CampusManagement /></AppLayout>} />

      {/* User Routes */}
      <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
      <Route path="/books" element={<AppLayout><Books /></AppLayout>} />
      <Route path="/books/:id" element={<AppLayout><BookDetails /></AppLayout>} />
      <Route path="/my-borrows" element={<AppLayout><MyBorrows /></AppLayout>} />
      <Route path="/returns" element={<AppLayout><ReturnBook /></AppLayout>} />
      <Route path="/fines" element={<AppLayout><Fines /></AppLayout>} />

      {/* Admin Routes */}
      <Route path="/admin" element={<AppLayout><AdminDashboard /></AppLayout>} />
      <Route path="/admin/books" element={<AppLayout><ManageBooks /></AppLayout>} />
      <Route path="/admin/users" element={<AppLayout><AdminUsers /></AppLayout>} />
      <Route path="/admin/borrows" element={<AppLayout><AdminBorrows /></AppLayout>} />
      <Route path="/admin/fines" element={<AppLayout><AdminFines /></AppLayout>} />

      {/* 404 Catch-All */}
      <Route path="*" element={<AppLayout><NotFound /></AppLayout>} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <LibraryProvider>
        <BrowserRouter>
          <AppRoutes />
        </BrowserRouter>
      </LibraryProvider>
    </AuthProvider>
  );
}
