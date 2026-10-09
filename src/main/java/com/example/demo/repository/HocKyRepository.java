package com.example.demo.repository;

import java.util.List;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.demo.entity.HocKy;

@Repository
public interface HocKyRepository extends JpaRepository<HocKy, UUID> {
    List<HocKy> findByMaHocKyContainingIgnoreCaseOrTenHocKyContainingIgnoreCase(
            String maHocKy, String tenHocKy);
    boolean existsByMaHocKy(String maHocKy);
}