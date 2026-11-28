package com.campus.studentservice.service;

import com.campus.studentservice.entity.Student;
import com.campus.studentservice.repository.StudentRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;
import java.util.Optional;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.mockito.Mockito.verify;

@ExtendWith(MockitoExtension.class)
class StudentServiceTest {

    @Mock
    private StudentRepository studentRepository;

    @InjectMocks
    private StudentService studentService;

    private Student sampleStudent;

    @BeforeEach
    void setUp() {
        sampleStudent = new Student(1L, "Alice Johnson", "alice@example.com", "Computer Science");
    }

    @Test
    @DisplayName("Unit Test: Create Student")
    void testCreateStudent() {
        given(studentRepository.save(any(Student.class))).willReturn(sampleStudent);

        Student savedStudent = studentService.createStudent(sampleStudent);

        assertThat(savedStudent).isNotNull();
        assertThat(savedStudent.getName()).isEqualTo("Alice Johnson");
        verify(studentRepository).save(sampleStudent);
    }

    @Test
    @DisplayName("Unit Test: Get All Students")
    void testGetAllStudents() {
        Student secondStudent = new Student(2L, "Bob Smith", "bob@example.com", "Electronics");
        given(studentRepository.findAll()).willReturn(List.of(sampleStudent, secondStudent));

        List<Student> students = studentService.getAllStudents();

        assertThat(students).hasSize(2);
        assertThat(students.get(0).getDepartment()).isEqualTo("Computer Science");
    }

    @Test
    @DisplayName("Unit Test: Get Student By ID")
    void testGetStudentById() {
        given(studentRepository.findById(1L)).willReturn(Optional.of(sampleStudent));

        Optional<Student> found = studentService.getStudentById(1L);

        assertThat(found).isPresent();
        assertThat(found.get().getEmail()).isEqualTo("alice@example.com");
    }
}
