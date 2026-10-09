package com.example.demo.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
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

    // GET ALL
    @GetMapping
    public List<Student> list(@RequestParam(required = false) String keyword) {
        return studentService.search(keyword);
    }

    // GET BY ID
    @GetMapping("/{id}")
    public Student getById(@PathVariable UUID id) {
        return studentService.getById(id);
    }

    // SEARCH
    @GetMapping("/search")
    public List<Student> search(@RequestParam String name) {
        return studentService.search(name);
    }

    // CREATE
    @PostMapping
    public Student create(@RequestBody Student student) {
        return studentService.save(student);
    }

    // ✅ UPDATE (đổi từ POST /update/{id} → PUT /{id})
    @PutMapping("/{id}")
    public Student update(@PathVariable UUID id, @RequestBody Student student) {
        student.setId(id);
        return studentService.save(student);
    }

    // ✅ DELETE (đổi từ POST /delete/{id} → DELETE /{id})
    @DeleteMapping("/{id}")
    public String delete(@PathVariable UUID id) {
        studentService.delete(id);
        return "Đã xóa sinh viên có id: " + id;
    }
}