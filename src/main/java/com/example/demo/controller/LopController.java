package com.example.demo.controller;

import java.util.List;
import java.util.UUID;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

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
    public void delete(@PathVariable UUID id) {
        lopService.delete(id);
    }
}