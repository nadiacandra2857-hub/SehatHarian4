package com.sehatharian.controller;

import com.sehatharian.dto.AuthDtos.AuthResponse;
import com.sehatharian.dto.AuthDtos.LoginRequest;
import com.sehatharian.dto.AuthDtos.RegisterRequest;
import com.sehatharian.dto.AuthDtos.UpdateProfileRequest;
import com.sehatharian.entity.User;
import com.sehatharian.service.AuthService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PutMapping("/profile")
    public ResponseEntity<User> updateProfile(@AuthenticationPrincipal String userId,
                                              @RequestBody UpdateProfileRequest request) {
        String effectiveUserId = (userId != null && !userId.isBlank()) ? userId : "u_nadia_default";
        return ResponseEntity.ok(authService.updateProfile(effectiveUserId, request));
    }
}
