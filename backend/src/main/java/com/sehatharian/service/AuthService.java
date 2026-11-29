package com.sehatharian.service;

import com.sehatharian.dto.AuthDtos.AuthResponse;
import com.sehatharian.dto.AuthDtos.LoginRequest;
import com.sehatharian.dto.AuthDtos.RegisterRequest;
import com.sehatharian.dto.AuthDtos.UpdateProfileRequest;
import com.sehatharian.entity.User;
import com.sehatharian.repository.UserRepository;
import com.sehatharian.security.JwtTokenProvider;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.UUID;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider tokenProvider;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder, JwtTokenProvider tokenProvider) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenProvider = tokenProvider;
    }

    public AuthResponse login(LoginRequest request) {
        User user = userRepository.findByUsernameOrEmail(request.getUsernameOrEmail(), request.getUsernameOrEmail())
                .orElseThrow(() -> new RuntimeException("Username/email atau password salah"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Username/email atau password salah");
        }

        String token = tokenProvider.generateToken(user.getId(), user.getUsername());

        return AuthResponse.builder()
                .token(token)
                .id(user.getId())
                .username(user.getUsername())
                .email(user.getEmail())
                .ageGroup(user.getAgeGroup())
                .activityGroup(user.getActivityGroup())
                .avatarUrl(user.getAvatarUrl())
                .theme(user.getTheme())
                .role(user.getRole())
                .build();
    }

    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username sudah digunakan");
        }
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email sudah digunakan");
        }

        int currentYear = LocalDate.now().getYear();
        int birthYear = request.getBirthDate().getYear();
        String ageGroup = (currentYear - birthYear >= 60) ? "lansia" : "dewasa";

        User newUser = User.builder()
                .id("u_" + UUID.randomUUID().toString().substring(0, 8))
                .username(request.getUsername())
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .birthDate(request.getBirthDate())
                .ageGroup(ageGroup)
                .activityGroup(request.getActivityGroup() != null ? request.getActivityGroup() : "luar_rumah")
                .avatarUrl("/assets/gambar1.jpg")
                .theme("light")
                .role("user")
                .build();

        userRepository.save(newUser);

        String token = tokenProvider.generateToken(newUser.getId(), newUser.getUsername());

        return AuthResponse.builder()
                .token(token)
                .id(newUser.getId())
                .username(newUser.getUsername())
                .email(newUser.getEmail())
                .ageGroup(newUser.getAgeGroup())
                .activityGroup(newUser.getActivityGroup())
                .avatarUrl(newUser.getAvatarUrl())
                .theme(newUser.getTheme())
                .role(newUser.getRole())
                .build();
    }

    public User updateProfile(String userId, UpdateProfileRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        if (request.getUsername() != null && !request.getUsername().isBlank()) {
            user.setUsername(request.getUsername());
        }
        if (request.getBirthDate() != null) {
            user.setBirthDate(request.getBirthDate());
            int currentYear = LocalDate.now().getYear();
            int birthYear = request.getBirthDate().getYear();
            user.setAgeGroup((currentYear - birthYear >= 60) ? "lansia" : "dewasa");
        }
        if (request.getActivityGroup() != null && !request.getActivityGroup().isBlank()) {
            user.setActivityGroup(request.getActivityGroup());
        }
        if (request.getAvatarUrl() != null && !request.getAvatarUrl().isBlank()) {
            user.setAvatarUrl(request.getAvatarUrl());
        }
        if (request.getTheme() != null && !request.getTheme().isBlank()) {
            user.setTheme(request.getTheme());
        }

        return userRepository.save(user);
    }
}
