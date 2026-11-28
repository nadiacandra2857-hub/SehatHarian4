package com.sehatharian.repository;

import com.sehatharian.entity.SleepSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface SleepScheduleRepository extends JpaRepository<SleepSchedule, String> {
    Optional<SleepSchedule> findByUserId(String userId);
}
