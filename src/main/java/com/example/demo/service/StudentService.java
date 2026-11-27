package com.example.demo.service;

import java.util.List;
import java.util.UUID;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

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

    private static final Pattern STUDENT_CODE_PATTERN = Pattern.compile("^SV(\\d+)$", Pattern.CASE_INSENSITIVE);

    // Cho Yêu cầu 1 + 6: Thêm / Cập nhật
    public synchronized Student save(Student student) {
        validateRequiredFields(student);

        if (student.getId() == null) {
            student.setStudentCode(generateNextStudentCode());
        } else {
            Student existing = studentRepository.findById(student.getId())
                    .orElseThrow(() -> new ResourceNotFoundException("Không tìm thấy sinh viên id: " + student.getId()));
            if (student.getStudentCode() == null || student.getStudentCode().trim().isEmpty()) {
                student.setStudentCode(existing.getStudentCode());
            } else {
                String trimmedCode = student.getStudentCode().trim();
                if (!trimmedCode.equalsIgnoreCase(existing.getStudentCode())
                        && studentRepository.existsByStudentCode(trimmedCode)) {
                    throw new RuntimeException("Mã sinh viên đã tồn tại: " + trimmedCode);
                }
                student.setStudentCode(trimmedCode);
            }
        }
        return studentRepository.save(student);
    }

    private void validateRequiredFields(Student student) {
        if (student == null
                || isBlank(student.getFullName())
                || student.getDateOfBirth() == null
                || isBlank(student.getGender())
                || isBlank(student.getPhone())
                || isBlank(student.getEmail())
                || isBlank(student.getClassName())) {
            throw new RuntimeException("Vui lòng nhập đầy đủ Họ tên, Ngày sinh, Giới tính, SĐT, Email và Lớp!");
        }
        student.setFullName(student.getFullName().trim());
        student.setGender(student.getGender().trim());
        student.setPhone(student.getPhone().trim());
        student.setEmail(student.getEmail().trim());
        student.setClassName(student.getClassName().trim());
    }

    private boolean isBlank(String value) {
        return value == null || value.trim().isEmpty();
    }

    private String generateNextStudentCode() {
        int maxNumber = 0;
        for (String code : studentRepository.findAllStudentCodes()) {
            if (code == null) {
                continue;
            }
            Matcher matcher = STUDENT_CODE_PATTERN.matcher(code.trim());
            if (matcher.matches()) {
                try {
                    int num = Integer.parseInt(matcher.group(1));
                    if (num > maxNumber) {
                        maxNumber = num;
                    }
                } catch (NumberFormatException ignored) {
                    // Bỏ qua mã không phải số hợp lệ
                }
            }
        }

        int nextNumber = maxNumber + 1;
        String nextCode = String.format("SV%03d", nextNumber);
        while (studentRepository.existsByStudentCode(nextCode)) {
            nextNumber++;
            nextCode = String.format("SV%03d", nextNumber);
        }
        return nextCode;
    }

    // Cho Yêu cầu 2: Xóa
    public void delete(UUID id) {
        if (!studentRepository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy sinh viên id: " + id);
        }
        studentRepository.deleteById(id);
    }
}