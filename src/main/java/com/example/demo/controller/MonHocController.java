package com.example.demo.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.example.demo.entity.MonHoc;
import com.example.demo.service.MonHocService;

@RestController
@RequestMapping("/api/monhoc")
public class MonHocController {

    @Autowired
    private MonHocService monHocService;

    @GetMapping
    public List<MonHoc> list(@RequestParam(required = false) String keyword) {
        return monHocService.search(keyword);
    }

    @GetMapping("/{id}")
    public MonHoc getById(@PathVariable UUID id) {
        return monHocService.getById(id);
    }

    // ✅ THÊM METHOD NÀY
    @GetMapping("/search")
    public List<MonHoc> search(@RequestParam String name) {
        return monHocService.search(name);
    }

    @PostMapping
    public MonHoc create(@RequestBody MonHoc monHoc) {
        return monHocService.save(monHoc);
    }

    @PutMapping("/{id}")
    public MonHoc update(@PathVariable UUID id, @RequestBody MonHoc monHoc) {
        monHoc.setId(id);
        return monHocService.save(monHoc);
    }

    @DeleteMapping("/{id}")
    public String delete(@PathVariable UUID id) {
        monHocService.delete(id);
        return "Đã xóa môn học có id: " + id;
    }
}