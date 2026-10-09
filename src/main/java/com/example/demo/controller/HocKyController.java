package com.example.demo.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.demo.entity.HocKy;
import com.example.demo.service.HocKyService;

@RestController
@RequestMapping("/api/hocky")
public class HocKyController {

    @Autowired
    private HocKyService hocKyService;

    @GetMapping
    public List<HocKy> list(@RequestParam(required = false) String keyword) {
        return hocKyService.search(keyword);
    }

    @GetMapping("/{id}")
    public HocKy getById(@PathVariable UUID id) {
        return hocKyService.getById(id);
    }

    // ✅ THÊM METHOD NÀY
    @GetMapping("/search")
    public List<HocKy> search(@RequestParam String name) {
        return hocKyService.search(name);
    }

    @PostMapping
    public HocKy create(@RequestBody HocKy hocKy) {
        return hocKyService.save(hocKy);
    }

    @PutMapping("/{id}")
    public HocKy update(@PathVariable UUID id, @RequestBody HocKy hocKy) {
        hocKy.setId(id);
        return hocKyService.save(hocKy);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable UUID id) {
        hocKyService.delete(id);
        return "Đã xóa học kỳ có id: " + id;
    }
}