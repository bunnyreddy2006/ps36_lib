package com.booksphere.book.service;

import com.booksphere.book.entity.Book;
import com.booksphere.book.entity.Borrow;
import com.booksphere.book.repository.BookRepository;
import com.booksphere.book.repository.BorrowRepository;

import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
public class BorrowService {

    private final BorrowRepository borrowRepository;
    private final BookRepository bookRepository;

    public BorrowService(BorrowRepository borrowRepository,
                         BookRepository bookRepository) {
        this.borrowRepository = borrowRepository;
        this.bookRepository = bookRepository;
    }

    // Get all borrow records
    public List<Borrow> getAllBorrows() {
        return borrowRepository.findAll();
    }

    // Get borrow records by user ID
    public List<Borrow> getBorrowsByUserId(String userId) {
        return borrowRepository.findByUserId(userId);
    }

    // Get borrow record by ID
    public Optional<Borrow> getBorrowById(Long id) {
        return borrowRepository.findById(id);
    }

    // Borrow a book
    public Borrow borrowBook(Borrow borrow) {

        Optional<Book> optionalBook =
                bookRepository.findById(borrow.getBookId());

        if (optionalBook.isEmpty()) {
            throw new RuntimeException("Book not found");
        }

        Book book = optionalBook.get();

        if (book.getAvailableCopies() <= 0) {
            throw new RuntimeException("Book is not available");
        }

        // Reduce available copies
        book.setAvailableCopies(book.getAvailableCopies() - 1);
        book.setAvailable(book.getAvailableCopies() > 0);

        bookRepository.save(book);

        // Set borrow details
        borrow.setBookTitle(book.getTitle());
        borrow.setBorrowDate(LocalDate.now().toString());

        if (borrow.getDueDate() == null || borrow.getDueDate().isBlank()) {
            borrow.setDueDate(LocalDate.now().plusDays(14).toString());
        }

        borrow.setStatus("BORROWED");

        return borrowRepository.save(borrow);
    }

    // Return a book
    public Borrow returnBook(Long borrowId) {

        Optional<Borrow> optionalBorrow =
                borrowRepository.findById(borrowId);

        if (optionalBorrow.isEmpty()) {
            throw new RuntimeException("Borrow record not found");
        }

        Borrow borrow = optionalBorrow.get();

        if ("RETURNED".equalsIgnoreCase(borrow.getStatus())) {
            throw new RuntimeException("Book is already returned");
        }

        // Increase available copies
        Optional<Book> optionalBook =
                bookRepository.findById(borrow.getBookId());

        if (optionalBook.isPresent()) {
            Book book = optionalBook.get();
            book.setAvailableCopies(book.getAvailableCopies() + 1);
            book.setAvailable(true);
            bookRepository.save(book);
        }

        // Update borrow status
        borrow.setReturnDate(LocalDate.now().toString());
        borrow.setStatus("RETURNED");

        return borrowRepository.save(borrow);
    }

    // Delete borrow record
    public void deleteBorrow(Long id) {
        borrowRepository.deleteById(id);
    }
}
