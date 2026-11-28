package com.sehatharian.controller;

import com.sehatharian.service.AttendanceService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*")
public class AttendanceController {

    private final AttendanceService attendanceService;

    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats(@AuthenticationPrincipal String userId) {
        String effectiveUserId = (userId != null && !userId.isBlank()) ? userId : "u_nadia_default";
        return ResponseEntity.ok(attendanceService.getAttendanceStats(effectiveUserId));
    }

    @PostMapping("/check-in")
    public ResponseEntity<Map<String, Object>> checkIn(@AuthenticationPrincipal String userId) {
        String effectiveUserId = (userId != null && !userId.isBlank()) ? userId : "u_nadia_default";
        return ResponseEntity.ok(attendanceService.checkIn(effectiveUserId));
    }
}
