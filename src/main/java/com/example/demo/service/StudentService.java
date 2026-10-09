package com.example.demo.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.example.demo.entity.Student;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.StudentRepository;

@Service
public class StudentService {

    private final StudentRepository studentRepository;

    public StudentService(StudentRepository studentRepository) {
        this.studentRepository = studentRepository;
    }

    // Cho Yêu cầu 5: GET ALL
    public List<Student> getAll() {
        return studentRepository.findAll();
    }

    // Cho Yêu cầu 3: Tìm kiếm
    public List<Student> search(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return studentRepository.findAll();
        }
        String value = keyword.trim();
        return studentRepository
                .findByStudentCodeContainingIgnoreCaseOrFullNameContainingIgnoreCaseOrEmailContainingIgnoreCaseOrPhoneContainingIgnoreCase(
                        value, value, value, value);
    }

    // Cho Yêu cầu 4: Lấy theo ID
    public Student getById(UUID id) {
        return studentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy sinh viên id: " + id));
    }

    // Cho Yêu cầu 1 + 6: Thêm / Cập nhật
    public Student save(Student student) {
        if (student.getId() == null && studentRepository.existsByStudentCode(student.getStudentCode())) {
            throw new RuntimeException("Mã sinh viên đã tồn tại: " + student.getStudentCode());
        }
        return studentRepository.save(student);
    }

    // Cho Yêu cầu 2: Xóa
    public void delete(UUID id) {
        if (!studentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy lớp id: " + id);
        }
        studentRepository.deleteById(id);
    }
}