package com.example.demo.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.GiangVien;

@Repository
public interface GiangVienRepository extends JpaRepository<GiangVien, UUID> {
    List<GiangVien> findByMaGvContainingIgnoreCaseOrHoTenContainingIgnoreCase(String maGv, String hoTen);
    boolean existsByMaGv(String maGv);
}