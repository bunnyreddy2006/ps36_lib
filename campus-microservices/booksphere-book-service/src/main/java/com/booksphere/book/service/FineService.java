package com.booksphere.book.service;

import com.booksphere.book.entity.Borrow;
import com.booksphere.book.entity.Fine;
import com.booksphere.book.repository.BorrowRepository;
import com.booksphere.book.repository.FineRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Optional;

@Service
public class FineService {

    private final FineRepository fineRepository;
    private final BorrowRepository borrowRepository;

    public FineService(FineRepository fineRepository,
                       BorrowRepository borrowRepository) {
        this.fineRepository = fineRepository;
        this.borrowRepository = borrowRepository;
    }

    public List<Fine> getAllFines() {
        return fineRepository.findAll();
    }

    public Optional<Fine> getFineById(Long id) {
        return fineRepository.findById(id);
    }

    public List<Fine> getFinesByUserId(String userId) {
        return fineRepository.findByUserId(userId);
    }

    public Optional<Fine> getFineByBorrowId(Long borrowId) {
        List<Fine> fines = fineRepository.findByBorrowId(borrowId);

        if (fines.isEmpty()) {
            return Optional.empty();
        }

        return Optional.of(fines.get(0));
    }

    public Fine createFine(Long borrowId) {

        Optional<Borrow> optionalBorrow = borrowRepository.findById(borrowId);

        if (optionalBorrow.isEmpty()) {
            throw new RuntimeException("Borrow record not found");
        }

        Borrow borrow = optionalBorrow.get();

        LocalDate dueDate = LocalDate.parse(borrow.getDueDate());
        LocalDate returnDate;

        if (borrow.getReturnDate() == null) {
            returnDate = LocalDate.now();
        } else {
            returnDate = LocalDate.parse(borrow.getReturnDate());
        }

        long daysLate = ChronoUnit.DAYS.between(dueDate, returnDate);

        if (daysLate <= 0) {
            daysLate = 0;
        }

        double amount = daysLate * 5.0;

        Fine fine = new Fine();

        fine.setBorrowId(borrow.getId());
        fine.setUserId(borrow.getUserId());
        fine.setUserName(borrow.getUserName());
        fine.setBookId(borrow.getBookId());
        fine.setBookTitle(borrow.getBookTitle());
        fine.setDueDate(borrow.getDueDate());
        fine.setReturnDate(borrow.getReturnDate());
        fine.setLateDays((int) daysLate);
        fine.setAmount(amount);
        fine.setStatus(amount > 0 ? "UNPAID" : "NO_FINE");

        return fineRepository.save(fine);
    }

    public Fine payFine(Long id) {

        Optional<Fine> optionalFine = fineRepository.findById(id);

        if (optionalFine.isEmpty()) {
            throw new RuntimeException("Fine not found");
        }

        Fine fine = optionalFine.get();

        fine.setStatus("PAID");

        return fineRepository.save(fine);
    }

    public void deleteFine(Long id) {
        fineRepository.deleteById(id);
    }
}