package com.sehatharian.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "users")
public class User {

    @Id
    private String id;

    @Column(nullable = false, unique = true, length = 50)
    private String username;

    @Column(nullable = false, unique = true, length = 100)
    private String email;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(name = "birth_date", nullable = false)
    private LocalDate birthDate;

    @Column(name = "age_group", nullable = false, length = 20)
    private String ageGroup; // 'dewasa' / 'lansia'

    @Column(name = "activity_group", nullable = false, length = 30)
    private String activityGroup; // 'luar_rumah' / 'dalam_rumah'

    @Column(name = "avatar_url")
    private String avatarUrl;

    @Column(length = 20)
    private String theme = "light";

    @Column(length = 20)
    private String role = "user"; // 'user' / 'admin'

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public User() {}

    public User(String id, String username, String email, String passwordHash, LocalDate birthDate,
                String ageGroup, String activityGroup, String avatarUrl, String theme, String role, LocalDateTime createdAt) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.passwordHash = passwordHash;
        this.birthDate = birthDate;
        this.ageGroup = ageGroup;
        this.activityGroup = activityGroup;
        this.avatarUrl = avatarUrl;
        this.theme = theme != null ? theme : "light";
        this.role = role != null ? role : "user";
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String id;
        private String username;
        private String email;
        private String passwordHash;
        private LocalDate birthDate;
        private String ageGroup;
        private String activityGroup;
        private String avatarUrl;
        private String theme = "light";
        private String role = "user";
        private LocalDateTime createdAt = LocalDateTime.now();

        public Builder id(String id) { this.id = id; return this; }
        public Builder username(String username) { this.username = username; return this; }
        public Builder email(String email) { this.email = email; return this; }
        public Builder passwordHash(String passwordHash) { this.passwordHash = passwordHash; return this; }
        public Builder birthDate(LocalDate birthDate) { this.birthDate = birthDate; return this; }
        public Builder ageGroup(String ageGroup) { this.ageGroup = ageGroup; return this; }
        public Builder activityGroup(String activityGroup) { this.activityGroup = activityGroup; return this; }
        public Builder avatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; return this; }
        public Builder theme(String theme) { this.theme = theme; return this; }
        public Builder role(String role) { this.role = role; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public User build() {
            return new User(id, username, email, passwordHash, birthDate, ageGroup, activityGroup, avatarUrl, theme, role, createdAt);
        }
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }

    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }

    public String getPasswordHash() { return passwordHash; }
    public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }

    public LocalDate getBirthDate() { return birthDate; }
    public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }

    public String getAgeGroup() { return ageGroup; }
    public void setAgeGroup(String ageGroup) { this.ageGroup = ageGroup; }

    public String getActivityGroup() { return activityGroup; }
    public void setActivityGroup(String activityGroup) { this.activityGroup = activityGroup; }

    public String getAvatarUrl() { return avatarUrl; }
    public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }

    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
