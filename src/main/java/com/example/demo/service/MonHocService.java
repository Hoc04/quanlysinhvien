package com.example.demo.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;

import com.example.demo.entity.MonHoc;
import com.example.demo.repository.MonHocRepository;

@Service
public class MonHocService {

    private final MonHocRepository repo;

    public MonHocService(MonHocRepository repo) { this.repo = repo; }

    public List<MonHoc> getAll() { return repo.findAll(); }

    public List<MonHoc> search(String keyword) {
        if (keyword == null || keyword.trim().isEmpty()) return repo.findAll();
        String v = keyword.trim();
        return repo.findByMaMonContainingIgnoreCaseOrTenMonContainingIgnoreCase(v, v);
    }

    public MonHoc getById(UUID id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Không tìm thấy môn học id: " + id));
    }

    public MonHoc save(MonHoc m) {
        if (m.getId() == null && repo.existsByMaMon(m.getMaMon()))
            throw new RuntimeException("Mã môn đã tồn tại: " + m.getMaMon());
        return repo.save(m);
    }

    public void delete(UUID id) {
        if (!repo.existsById(id)) throw new RuntimeException("Không tìm thấy môn học id: " + id);
        repo.deleteById(id);
    }
}