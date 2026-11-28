package com.sehatharian.repository;

import com.sehatharian.entity.WaterTarget;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.Optional;

@Repository
public interface WaterRepository extends JpaRepository<WaterTarget, String> {
    Optional<WaterTarget> findByUserIdAndTargetDate(String userId, LocalDate targetDate);
}
