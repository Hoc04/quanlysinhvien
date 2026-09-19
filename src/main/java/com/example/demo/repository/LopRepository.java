package com.example.demo.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.Lop;

@Repository
public interface LopRepository extends JpaRepository<Lop, UUID> {

    List<Lop> findByMaLopContainingIgnoreCaseOrTenLopContainingIgnoreCase(
            String maLop, String tenLop);

    boolean existsByMaLop(String maLop);
}