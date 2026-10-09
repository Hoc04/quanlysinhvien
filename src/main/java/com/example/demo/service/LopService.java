package com.example.demo.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.example.demo.entity.Lop;
import com.example.demo.exception.ResourceNotFoundException;
import com.example.demo.repository.LopRepository;

@Service
public class LopService {

    private final LopRepository lopRepository;

    public LopService(LopRepository lopRepository) {
        this.lopRepository = lopRepository;
    }

    public List<Lop> getAll() {
        return lopRepository.findAll();
    }

    public List<Lop> search(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) {
            return lopRepository.findAll();
        }
        String value = keyword.trim();
        return lopRepository.findByMaLopContainingIgnoreCaseOrTenLopContainingIgnoreCase(value, value);
    }

    public Lop getById(UUID id) {
        return lopRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy lớp id: " + id));
    }

    public Lop save(Lop lop) {
        if (lop.getId() == null && lopRepository.existsByMaLop(lop.getMaLop())) {
            throw new RuntimeException("Mã lớp đã tồn tại: " + lop.getMaLop());
        }
        return lopRepository.save(lop);
    }

    public void delete(UUID id) {
        if (!lopRepository.existsById(id)) {
            throw new ResourceNotFoundException("Không tìm thấy lớp id: " + id);
        }
        lopRepository.deleteById(id);
    }
}