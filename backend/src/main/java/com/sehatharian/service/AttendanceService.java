package com.sehatharian.service;

import com.sehatharian.entity.Attendance;
import com.sehatharian.entity.User;
import com.sehatharian.repository.AttendanceRepository;
import com.sehatharian.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;
    private final UserRepository userRepository;

    public AttendanceService(AttendanceRepository attendanceRepository, UserRepository userRepository) {
        this.attendanceRepository = attendanceRepository;
        this.userRepository = userRepository;
    }

    public Map<String, Object> checkIn(String userId) {
        LocalDate today = LocalDate.now();
        LocalDate periodStart = today.minusDays(today.getDayOfYear() % 90);

        if (attendanceRepository.findByUserIdAndAttendanceDate(userId, today).isPresent()) {
            throw new RuntimeException("Anda sudah melakukan absensi hari ini");
        }

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Attendance attendance = Attendance.builder()
                .id("att_" + UUID.randomUUID().toString().substring(0, 8))
                .user(user)
                .attendanceDate(today)
                .periodStart(periodStart)
                .build();

        attendanceRepository.save(attendance);

        return getAttendanceStats(userId);
    }

    public Map<String, Object> getAttendanceStats(String userId) {
        LocalDate today = LocalDate.now();
        LocalDate periodStart = today.minusDays(today.getDayOfYear() % 90);

        long attendedCount = attendanceRepository.countByUserIdAndPeriodStart(userId, periodStart);
        long elapsedDaysInPeriod = Math.max(1, ChronoUnit.DAYS.between(periodStart, today) + 1);

        double rate = ((double) attendedCount / elapsedDaysInPeriod) * 100.0;
        int ratePercentage = (int) Math.min(100, Math.round(rate));

        boolean checkedInToday = attendanceRepository.findByUserIdAndAttendanceDate(userId, today).isPresent();

        Map<String, Object> stats = new HashMap<>();
        stats.put("checkedInToday", checkedInToday);
        stats.put("attendedCount", attendedCount);
        stats.put("challengeDay", Math.min(90, elapsedDaysInPeriod));
        stats.put("attendanceRate", ratePercentage);
        stats.put("periodStart", periodStart);

        return stats;
    }
}
