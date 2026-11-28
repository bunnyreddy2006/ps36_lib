import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_BOOKS, INITIAL_BORROWS, INITIAL_FINES, INITIAL_USERS } from '../data/mockBooks';
import { bookService, borrowService, fineService } from '../services/api';

const LibraryContext = createContext(null);

export const LibraryProvider = ({ children }) => {
  const [books, setBooks] = useState(INITIAL_BOOKS);
  const [borrows, setBorrows] = useState(INITIAL_BORROWS);
  const [fines, setFines] = useState(INITIAL_FINES);
  const [users, setUsers] = useState(INITIAL_USERS);
  const [toast, setToast] = useState(null);

  // Fetch initial data from backend microservice
  useEffect(() => {
    loadBackendData();
  }, []);

  const loadBackendData = async () => {
    try {
      const fetchedBooks = await bookService.getAllBooks();
      if (fetchedBooks && fetchedBooks.length > 0) {
        setBooks(fetchedBooks);
      }
      const fetchedBorrows = await borrowService.getAllBorrows();
      if (fetchedBorrows && fetchedBorrows.length > 0) {
        setBorrows(fetchedBorrows);
      }
      const fetchedFines = await fineService.getAllFines();
      if (fetchedFines && fetchedFines.length > 0) {
        setFines(fetchedFines);
      }
    } catch (e) {
      console.warn('Microservices offline or booting, utilizing local catalog cache:', e.message);
    }
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  // Borrow a book
  const borrowBook = async (bookId, user) => {
    const targetBook = books.find(b => String(b.id) === String(bookId));
    if (!targetBook) {
      showToast('Book not found!', 'error');
      return false;
    }
    if (targetBook.availableCopies <= 0) {
      showToast('Sorry, this book is currently unavailable to borrow.', 'error');
      return false;
    }

    // Check if user already borrowed this book active
    const alreadyBorrowed = borrows.some(b => String(b.bookId) === String(bookId) && String(b.userId) === String(user?.id || 'u1') && b.status !== 'RETURNED');
    if (alreadyBorrowed) {
      showToast('You currently have an active borrow for this book!', 'warning');
      return false;
    }

    const today = new Date();
    const dueDate = new Date();
    dueDate.setDate(today.getDate() + 14);

    const borrowPayload = {
      userId: user?.id ? String(user.id) : 'u1',
      userName: user?.name || 'Alex Mercer',
      bookId: Number(targetBook.id) || 1,
      bookTitle: targetBook.title,
      borrowDate: today.toISOString().split('T')[0],
      dueDate: dueDate.toISOString().split('T')[0],
      status: 'BORROWED'
    };

    let serverBorrow;
    try {
      serverBorrow = await borrowService.borrowBook(borrowPayload);
    } catch (err) {
      serverBorrow = { id: `br-${Date.now()}`, ...borrowPayload };
    }

    const newBorrow = {
      id: serverBorrow.id || `br-${Date.now()}`,
      userId: serverBorrow.userId || borrowPayload.userId,
      userName: serverBorrow.userName || borrowPayload.userName,
      bookId: targetBook.id,
      bookTitle: targetBook.title,
      bookCover: targetBook.cover,
      author: targetBook.author,
      borrowDate: serverBorrow.borrowDate || borrowPayload.borrowDate,
      dueDate: serverBorrow.dueDate || borrowPayload.dueDate,
      returnDate: null,
      status: 'BORROWED'
    };

    // Update book copies
    setBooks(prev => prev.map(b => {
      if (String(b.id) === String(bookId)) {
        const newAvail = b.availableCopies - 1;
        return {
          ...b,
          availableCopies: newAvail,
          available: newAvail > 0
        };
      }
      return b;
    }));

    setBorrows(prev => [newBorrow, ...prev]);
    showToast(`Successfully borrowed "${targetBook.title}"! Due date: ${newBorrow.dueDate}`, 'success');
    return true;
  };

  // Return a book
  const returnBook = async (borrowId) => {
    const targetBorrow = borrows.find(b => String(b.id) === String(borrowId));
    if (!targetBorrow) {
      showToast('Borrow record not found', 'error');
      return false;
    }

    try {
      await borrowService.returnBook(borrowId);
    } catch (err) {
      console.warn("Return API fallback:", err.message);
    }

    const todayStr = new Date().toISOString().split('T')[0];

    // Update borrow record
    setBorrows(prev => prev.map(b => {
      if (String(b.id) === String(borrowId)) {
        return {
          ...b,
          returnDate: todayStr,
          status: 'RETURNED'
        };
      }
      return b;
    }));

    // Update book copy count
    setBooks(prev => prev.map(b => {
      if (String(b.id) === String(targetBorrow.bookId)) {
        const newAvail = b.availableCopies + 1;
        return {
          ...b,
          availableCopies: newAvail,
          available: true
        };
      }
      return b;
    }));

    showToast(`Successfully returned "${targetBorrow.bookTitle}"!`, 'success');
    return true;
  };

  // Add a book (Admin)
  const addBook = async (bookData) => {
    const newBookPayload = {
      title: bookData.title,
      author: bookData.author,
      category: bookData.category || 'General',
      description: bookData.description || 'No description provided.',
      cover: bookData.cover || 'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?auto=format&fit=crop&w=600&q=80',
      availableCopies: Number(bookData.availableCopies || 3),
      totalCopies: Number(bookData.totalCopies || 3),
      available: Number(bookData.availableCopies || 3) > 0,
      isbn: bookData.isbn || `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      publishedYear: Number(bookData.publishedYear || new Date().getFullYear()),
      rating: 5.0
    };

    let savedBook;
    try {
      savedBook = await bookService.createBook(newBookPayload);
    } catch (err) {
      console.warn('Backend book add error, using local fallback:', err.message);
    }

    const newBook = savedBook || {
      id: `b-${Date.now()}`,
      ...newBookPayload
    };

    setBooks(prev => [newBook, ...prev]);
    showToast(`Added "${newBook.title}" to catalog!`, 'success');
    return newBook;
  };

  // Edit a book (Admin)
  const updateBook = async (bookId, bookData) => {
    try {
      await bookService.updateBook(bookId, bookData);
    } catch (err) {
      console.warn('Backend update book error:', err.message);
    }

    setBooks(prev => prev.map(b => {
      if (String(b.id) === String(bookId)) {
        const total = Number(bookData.totalCopies ?? b.totalCopies);
        const avail = Number(bookData.availableCopies ?? b.availableCopies);
        return {
          ...b,
          ...bookData,
          totalCopies: total,
          availableCopies: avail,
          available: avail > 0
        };
      }
      return b;
    }));
    showToast(`Updated book information!`, 'success');
  };

  // Delete a book (Admin)
  const deleteBook = async (bookId) => {
    const targetBook = books.find(b => String(b.id) === String(bookId));
    try {
      await bookService.deleteBook(bookId);
    } catch (err) {
      console.warn('Backend delete book error:', err.message);
    }

    setBooks(prev => prev.filter(b => String(b.id) !== String(bookId)));
    showToast(`Removed "${targetBook?.title || 'Book'}" from catalog.`, 'info');
  };

  // Delete a user (Admin)
  const deleteUser = (userId, currentUserId) => {
    const targetUser = users.find(u => String(u.id) === String(userId));
    if (!targetUser) {
      showToast('User record not found.', 'error');
      return false;
    }
    if (targetUser.id === currentUserId || targetUser.role === 'ADMIN') {
      showToast('Cannot remove administrative accounts.', 'warning');
      return false;
    }
    setUsers(prev => prev.filter(u => String(u.id) !== String(userId)));
    showToast(`Removed member "${targetUser.name}" from system.`, 'info');
    return true;
  };

  // Add a user (Admin)
  const addUser = (userData) => {
    const newUser = {
      id: `u-${Date.now()}`,
      name: userData.name,
      email: userData.email,
      username: userData.username || userData.email.split('@')[0],
      role: userData.role || 'USER',
      membershipDate: new Date().toISOString().split('T')[0],
      activeBorrows: 0,
      totalFines: 0,
      status: 'ACTIVE'
    };
    setUsers(prev => [newUser, ...prev]);
    showToast(`Registered new member "${newUser.name}"!`, 'success');
    return newUser;
  };

  // Pay fine
  const payFine = async (fineId) => {
    try {
      await fineService.payFine(fineId);
    } catch (err) {
      console.warn('Backend fine payment error:', err.message);
    }

    setFines(prev => prev.map(f => {
      if (String(f.id) === String(fineId)) {
        return { ...f, status: 'PAID' };
      }
      return f;
    }));
    showToast('Fine paid successfully! Receipt generated.', 'success');
  };

  return (
    <LibraryContext.Provider value={{
      books,
      borrows,
      fines,
      users,
      toast,
      showToast,
      borrowBook,
      returnBook,
      addBook,
      updateBook,
      deleteBook,
      deleteUser,
      addUser,
      payFine
    }}>
      {children}
      {toast && (
        <div className={`toast-notification toast-${toast.type}`}>
          <span>{toast.message}</span>
        </div>
      )}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
};
