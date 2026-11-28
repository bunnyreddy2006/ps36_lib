package com.campus.studentservice.controller;

import com.campus.studentservice.entity.Student;
import com.campus.studentservice.service.StudentService;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.List;
import java.util.Optional;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.BDDMockito.given;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(StudentController.class)
class StudentControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private StudentService studentService;

    @Autowired
    private ObjectMapper objectMapper;

    @Test
    @DisplayName("Controller Test: GET /students")
    void testGetAllStudents() throws Exception {
        Student student = new Student(1L, "Charlie Brown", "charlie@example.com", "IT");
        given(studentService.getAllStudents()).willReturn(List.of(student));

        mockMvc.perform(get("/students"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].name").value("Charlie Brown"))
                .andExpect(jsonPath("$[0].department").value("IT"));
    }

    @Test
    @DisplayName("Controller Test: POST /students")
    void testCreateStudent() throws Exception {
        Student student = new Student(1L, "David Miller", "david@example.com", "Mechanical");
        given(studentService.createStudent(any(Student.class))).willReturn(student);

        mockMvc.perform(post("/students")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(student)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("David Miller"));
    }

    @Test
    @DisplayName("Controller Test: GET /students/{id}")
    void testGetStudentById() throws Exception {
        Student student = new Student(1L, "Emma Watson", "emma@example.com", "Civil");
        given(studentService.getStudentById(1L)).willReturn(Optional.of(student));

        mockMvc.perform(get("/students/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Emma Watson"));
    }
}
