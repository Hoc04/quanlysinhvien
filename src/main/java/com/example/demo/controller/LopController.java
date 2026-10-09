package com.example.demo.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.demo.entity.Lop;
import com.example.demo.service.LopService;

@RestController
@RequestMapping("/api/lop")
public class LopController {

    @Autowired
    private LopService lopService;

    @GetMapping
    public List<Lop> list(@RequestParam(required = false) String keyword) {
        return lopService.search(keyword);
    }

    @GetMapping("/{id}")
    public Lop getById(@PathVariable UUID id) {
        return lopService.getById(id);
    }

    // ✅ THÊM METHOD NÀY
    @GetMapping("/search")
    public List<Lop> search(@RequestParam String name) {
        return lopService.search(name);
    }

    @PostMapping
    public Lop create(@RequestBody Lop lop) {
        return lopService.save(lop);
    }

    @PutMapping("/{id}")
    public Lop update(@PathVariable UUID id, @RequestBody Lop lop) {
        lop.setId(id);
        return lopService.save(lop);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable UUID id) {
        lopService.delete(id);
        return "Đã xóa lớp có id: " + id;
    }
}