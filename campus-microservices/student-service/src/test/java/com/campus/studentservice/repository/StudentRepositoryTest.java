package com.campus.studentservice.repository;

import com.campus.studentservice.entity.Student;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.orm.jpa.DataJpaTest;

import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;

@DataJpaTest
class StudentRepositoryTest {

    @Autowired
    private StudentRepository studentRepository;

    @Test
    @DisplayName("Repository Test: Save and Find By ID")
    void testSaveAndFindStudent() {
        Student student = new Student("Frank Castle", "frank@example.com", "Cyber Security");
        Student savedStudent = studentRepository.save(student);

        assertThat(savedStudent.getId()).isNotNull();

        Optional<Student> found = studentRepository.findById(savedStudent.getId());
        assertThat(found).isPresent();
        assertThat(found.get().getName()).isEqualTo("Frank Castle");
    }
}
