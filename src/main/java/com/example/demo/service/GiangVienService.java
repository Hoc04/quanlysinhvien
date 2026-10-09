package com.example.demo.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.example.demo.entity.GiangVien;
import com.example.demo.repository.GiangVienRepository;

@Service
public class GiangVienService {

    private final GiangVienRepository repo;

    public GiangVienService(GiangVienRepository repo) { this.repo = repo; }

    public List<GiangVien> getAll() { return repo.findAll(); }

    public List<GiangVien> search(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) return repo.findAll();
        String v = keyword.trim();
        return repo.findByMaGvContainingIgnoreCaseOrHoTenContainingIgnoreCase(v, v);
    }

    public GiangVien getById(UUID id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Không tìm thấy giảng viên id: " + id));
    }

    public GiangVien save(GiangVien gv) {
        if (gv.getId() == null && repo.existsByMaGv(gv.getMaGv()))
            throw new RuntimeException("Mã GV đã tồn tại: " + gv.getMaGv());
        return repo.save(gv);
    }

    public void delete(UUID id) {
        if (!repo.existsById(id)) throw new RuntimeException("Không tìm thấy giảng viên id: " + id);
        repo.deleteById(id);
    }
}