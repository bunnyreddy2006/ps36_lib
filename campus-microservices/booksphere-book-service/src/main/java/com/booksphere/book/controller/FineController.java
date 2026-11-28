package com.booksphere.book.controller;

import com.booksphere.book.entity.Fine;
import com.booksphere.book.service.FineService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/fines")
@CrossOrigin(origins = "*")
public class FineController {

    private final FineService fineService;

    public FineController(FineService fineService) {
        this.fineService = fineService;
    }

    @GetMapping
    public List<Fine> getAllFines() {
        return fineService.getAllFines();
    }

    @GetMapping("/{id}")
    public Fine getFineById(@PathVariable Long id) {
        return fineService.getFineById(id).orElse(null);
    }

    @GetMapping("/user/{userId}")
    public List<Fine> getFinesByUserId(@PathVariable String userId) {
        return fineService.getFinesByUserId(userId);
    }

    @GetMapping("/borrow/{borrowId}")
    public Fine getFineByBorrowId(@PathVariable Long borrowId) {
        return fineService.getFineByBorrowId(borrowId).orElse(null);
    }

    @PostMapping("/{borrowId}")
    public Fine createFine(@PathVariable Long borrowId) {
        return fineService.createFine(borrowId);
    }

    @PutMapping("/{id}/pay")
    public Fine payFine(@PathVariable Long id) {
        return fineService.payFine(id);
    }

    @DeleteMapping("/{id}")
    public String deleteFine(@PathVariable Long id) {
        fineService.deleteFine(id);
        return "Fine deleted successfully";
    }
}