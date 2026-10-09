package com.example.demo.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.example.demo.entity.HocKy;
import com.example.demo.repository.HocKyRepository;

@Service
public class HocKyService {

    private final HocKyRepository hocKyRepository;

    public HocKyService(HocKyRepository hocKyRepository) {
        this.hocKyRepository = hocKyRepository;
    }

    public List<HocKy> getAll() { return hocKyRepository.findAll(); }

    public List<HocKy> search(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) return hocKyRepository.findAll();
        String value = keyword.trim();
        return hocKyRepository.findByMaHocKyContainingIgnoreCaseOrTenHocKyContainingIgnoreCase(value, value);
    }

    public HocKy getById(UUID id) {
        return hocKyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Không tìm thấy học kỳ id: " + id));
    }

    public HocKy save(HocKy hocKy) {
        if (hocKy.getId() == null && hocKyRepository.existsByMaHocKy(hocKy.getMaHocKy())) {
            throw new RuntimeException("Mã học kỳ đã tồn tại: " + hocKy.getMaHocKy());
        }
        return hocKyRepository.save(hocKy);
    }

    public void delete(UUID id) {
        if (!hocKyRepository.existsById(id)) {
            throw new RuntimeException("Không tìm thấy học kỳ id: " + id);
        }
        hocKyRepository.deleteById(id);
    }
}