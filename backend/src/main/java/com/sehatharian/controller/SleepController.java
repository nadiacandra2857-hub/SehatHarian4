package com.sehatharian.controller;

import com.sehatharian.entity.SleepSchedule;
import com.sehatharian.service.SleepService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/sleep")
@CrossOrigin(origins = "*")
public class SleepController {

    private final SleepService sleepService;

    public SleepController(SleepService sleepService) {
        this.sleepService = sleepService;
    }

    @GetMapping("/schedule")
    public ResponseEntity<SleepSchedule> getSchedule(@AuthenticationPrincipal String userId) {
        String effectiveUserId = (userId != null && !userId.isBlank()) ? userId : "u_nadia_default";
        return ResponseEntity.ok(sleepService.getSchedule(effectiveUserId));
    }

    @PutMapping("/schedule")
    public ResponseEntity<SleepSchedule> updateSchedule(@AuthenticationPrincipal String userId,
                                                        @RequestBody Map<String, String> body) {
        String effectiveUserId = (userId != null && !userId.isBlank()) ? userId : "u_nadia_default";
        String sleepTime = body.getOrDefault("sleepTime", "22:00");
        String wakeTime = body.getOrDefault("wakeTime", "06:00");
        String sleepRingtone = body.get("sleepRingtone");
        String wakeRingtone = body.get("wakeRingtone");

        return ResponseEntity.ok(sleepService.updateSchedule(effectiveUserId, sleepTime, wakeTime, sleepRingtone, wakeRingtone));
    }
}
