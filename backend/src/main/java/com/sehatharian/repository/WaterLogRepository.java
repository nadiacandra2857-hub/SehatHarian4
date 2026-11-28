package com.sehatharian.repository;

import com.sehatharian.entity.WaterLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface WaterLogRepository extends JpaRepository<WaterLog, String> {
    List<WaterLog> findByUserIdAndLogDateOrderByCreatedAtDesc(String userId, LocalDate logDate);
}
