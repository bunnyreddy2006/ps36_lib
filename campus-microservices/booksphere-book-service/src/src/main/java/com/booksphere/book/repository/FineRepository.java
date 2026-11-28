package com.booksphere.book.repository;

import com.booksphere.book.entity.Fine;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FineRepository extends JpaRepository<Fine, Long> {

    List<Fine> findByUserId(String userId);

    List<Fine> findByBorrowId(Long borrowId);
}