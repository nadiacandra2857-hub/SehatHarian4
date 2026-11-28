package com.sehatharian.repository;

import com.sehatharian.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, String> {
    Optional<Attendance> findByUserIdAndAttendanceDate(String userId, LocalDate attendanceDate);
    List<Attendance> findByUserIdAndAttendanceDateBetween(String userId, LocalDate start, LocalDate end);
    long countByUserIdAndPeriodStart(String userId, LocalDate periodStart);
}
