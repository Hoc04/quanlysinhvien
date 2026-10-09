package com.example.demo.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.demo.entity.GiangVien;
import com.example.demo.service.GiangVienService;

@RestController
@RequestMapping("/api/giangvien")
public class GiangVienController {

    @Autowired
    private GiangVienService giangVienService;

    @GetMapping
    public List<GiangVien> list(@RequestParam(required = false) String keyword) {
        return giangVienService.search(keyword);
    }

    @GetMapping("/{id}")
    public GiangVien getById(@PathVariable UUID id) {
        return giangVienService.getById(id);
    }

    // ✅ THÊM METHOD NÀY
    @GetMapping("/search")
    public List<GiangVien> search(@RequestParam String name) {
        return giangVienService.search(name);
    }

    @PostMapping
    public GiangVien create(@RequestBody GiangVien giangVien) {
        return giangVienService.save(giangVien);
    }

    @PutMapping("/{id}")
    public GiangVien update(@PathVariable UUID id, @RequestBody GiangVien giangVien) {
        giangVien.setId(id);
        return giangVienService.save(giangVien);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable UUID id) {
        giangVienService.delete(id);
        return "Đã xóa giảng viên có id: " + id;
    }
}