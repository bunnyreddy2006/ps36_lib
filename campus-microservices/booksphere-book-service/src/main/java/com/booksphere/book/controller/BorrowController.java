package com.booksphere.book.controller;

import com.booksphere.book.entity.Borrow;
import com.booksphere.book.service.BorrowService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/borrows")
@CrossOrigin(origins = "*")
public class BorrowController {

    private final BorrowService borrowService;

    public BorrowController(BorrowService borrowService) {
        this.borrowService = borrowService;
    }

    @GetMapping
    public List<Borrow> getAllBorrows() {
        return borrowService.getAllBorrows();
    }

    @GetMapping("/{id}")
    public Borrow getBorrowById(@PathVariable Long id) {
        return borrowService.getBorrowById(id).orElse(null);
    }

    @GetMapping("/user/{userId}")
    public List<Borrow> getBorrowsByUserId(@PathVariable String userId) {
        return borrowService.getBorrowsByUserId(userId);
    }

    @PostMapping
    public Borrow borrowBook(@RequestBody Borrow borrow,
                             @RequestHeader(value = "X-User-Name", required = false) String authUserName) {
        if (authUserName != null && !authUserName.isBlank()) {
            borrow.setUserId(authUserName);
            borrow.setUserName(authUserName);
        }
        return borrowService.borrowBook(borrow);
    }

    @PutMapping("/{id}/return")
    public Borrow returnBook(@PathVariable Long id) {
        return borrowService.returnBook(id);
    }

    @DeleteMapping("/{id}")
    public String deleteBorrow(@PathVariable Long id) {
        borrowService.deleteBorrow(id);
        return "Borrow record deleted successfully";
    }
}
