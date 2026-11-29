package com.sehatharian.service;

import com.sehatharian.entity.SleepSchedule;
import com.sehatharian.entity.User;
import com.sehatharian.repository.SleepScheduleRepository;
import com.sehatharian.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class SleepService {

    private final SleepScheduleRepository sleepScheduleRepository;
    private final UserRepository userRepository;

    public SleepService(SleepScheduleRepository sleepScheduleRepository, UserRepository userRepository) {
        this.sleepScheduleRepository = sleepScheduleRepository;
        this.userRepository = userRepository;
    }

    public SleepSchedule getSchedule(String userId) {
        return sleepScheduleRepository.findByUserId(userId)
                .orElseGet(() -> {
                    User user = userRepository.findById(userId)
                            .orElseThrow(() -> new RuntimeException("Pengguna tidak ditemukan: " + userId));
                    SleepSchedule defaultSchedule = SleepSchedule.builder()
                            .id("slp_" + UUID.randomUUID().toString().substring(0, 8))
                            .user(user)
                            .sleepTime("22:00")
                            .wakeTime("06:00")
                            .totalSleepHours(8.0)
                            .build();
                    return sleepScheduleRepository.save(defaultSchedule);
                });
    }

    public SleepSchedule updateSchedule(String userId, String sleepTime, String wakeTime, String sleepRingtone, String wakeRingtone) {
        SleepSchedule schedule = getSchedule(userId);
        schedule.setSleepTime(sleepTime);
        schedule.setWakeTime(wakeTime);
        if (sleepRingtone != null) schedule.setSleepRingtone(sleepRingtone);
        if (wakeRingtone != null) schedule.setWakeRingtone(wakeRingtone);

        double hours = calculateHours(sleepTime, wakeTime);
        schedule.setTotalSleepHours(hours);
        schedule.setUpdatedAt(LocalDateTime.now());

        return sleepScheduleRepository.save(schedule);
    }

    private double calculateHours(String sleepTime, String wakeTime) {
        String[] s = sleepTime.split(":");
        String[] w = wakeTime.split(":");
        int sMins = Integer.parseInt(s[0]) * 60 + Integer.parseInt(s[1]);
        int wMins = Integer.parseInt(w[0]) * 60 + Integer.parseInt(w[1]);

        int diff = wMins - sMins;
        if (diff <= 0) {
            diff += 24 * 60;
        }
        return Math.round((diff / 60.0) * 10.0) / 10.0;
    }
}
