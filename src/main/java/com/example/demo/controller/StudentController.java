package com.example.demo.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.entity.Student;
import com.example.demo.service.StudentService;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentService studentService;

    // =====================================================
    // YÊU CẦU 5: Lấy danh sách sinh viên (GET ALL)
    // URL: GET http://localhost:8080/api/students
    // =====================================================
    @GetMapping
    public List<Student> getAllStudents() {
        return studentService.getAll();
    }

    // =====================================================
    // YÊU CẦU 4: Lấy sinh viên theo ID
    // URL: GET http://localhost:8080/api/students/{id}
    // Ví dụ: http://localhost:8080/api/students/5b599794-18e8-4a45-a6c2-755dcaf3881a
    // =====================================================
    @GetMapping("/{id}")
    public Student getStudentById(@PathVariable UUID id) {
        return studentService.getById(id);
    }

    // =====================================================
    // YÊU CẦU 3: Tìm kiếm sinh viên theo tên
    // URL: GET http://localhost:8080/api/students/search?name=Nam
    // =====================================================
    @GetMapping("/search")
    public List<Student> searchStudents(@RequestParam("name") String name) {
        return studentService.search(name);
    }

    // =====================================================
    // YÊU CẦU 1: Thêm sinh viên
    // URL: POST http://localhost:8080/api/students
    // Body (JSON):
    // {
    //   "studentCode": "SV011",
    //   "fullName": "Nguyễn Văn Test",
    //   "email": "test@gmail.com",
    //   "phone": "0900000000",
    //   "className": "C2024A"
    // }
    // =====================================================
    @PostMapping
    public Student createStudent(@RequestBody Student student) {
        return studentService.save(student);
    }

    // =====================================================
    // YÊU CẦU 6: Cập nhật sinh viên
    // URL: POST http://localhost:8080/api/students/update/{id}
    // Body (JSON): giống như thêm mới
    // =====================================================
    @PostMapping("/update/{id}")
    public Student updateStudent(
            @PathVariable UUID id,
            @RequestBody Student student) {
        student.setId(id);
        return studentService.save(student);
    }

    // =====================================================
    // YÊU CẦU 2: Xóa sinh viên
    // URL: POST http://localhost:8080/api/students/delete/{id}
    // =====================================================
    @PostMapping("/delete/{id}")
    public String deleteStudent(@PathVariable UUID id) {
        studentService.delete(id);
        return "Đã xóa sinh viên có id: " + id;
    }
}