package com.sehatharian.dto;

import java.time.LocalDate;

public class AuthDtos {

    public static class LoginRequest {
        private String usernameOrEmail;
        private String password;

        public LoginRequest() {}
        public LoginRequest(String usernameOrEmail, String password) {
            this.usernameOrEmail = usernameOrEmail;
            this.password = password;
        }

        public String getUsernameOrEmail() { return usernameOrEmail; }
        public void setUsernameOrEmail(String usernameOrEmail) { this.usernameOrEmail = usernameOrEmail; }

        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }
    }

    public static class RegisterRequest {
        private String username;
        private String email;
        private String password;
        private LocalDate birthDate;
        private String activityGroup;

        public RegisterRequest() {}
        public RegisterRequest(String username, String email, String password, LocalDate birthDate, String activityGroup) {
            this.username = username;
            this.email = email;
            this.password = password;
            this.birthDate = birthDate;
            this.activityGroup = activityGroup;
        }

        public static Builder builder() { return new Builder(); }

        public static class Builder {
            private String username;
            private String email;
            private String password;
            private LocalDate birthDate;
            private String activityGroup;

            public Builder username(String username) { this.username = username; return this; }
            public Builder email(String email) { this.email = email; return this; }
            public Builder password(String password) { this.password = password; return this; }
            public Builder birthDate(LocalDate birthDate) { this.birthDate = birthDate; return this; }
            public Builder activityGroup(String activityGroup) { this.activityGroup = activityGroup; return this; }

            public RegisterRequest build() {
                return new RegisterRequest(username, email, password, birthDate, activityGroup);
            }
        }

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public String getPassword() { return password; }
        public void setPassword(String password) { this.password = password; }

        public LocalDate getBirthDate() { return birthDate; }
        public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }

        public String getActivityGroup() { return activityGroup; }
        public void setActivityGroup(String activityGroup) { this.activityGroup = activityGroup; }
    }

    public static class AuthResponse {
        private String token;
        private String id;
        private String username;
        private String email;
        private String ageGroup;
        private String activityGroup;
        private String avatarUrl;
        private String theme;
        private String role;

        public AuthResponse() {}
        public AuthResponse(String token, String id, String username, String email, String ageGroup,
                            String activityGroup, String avatarUrl, String theme, String role) {
            this.token = token;
            this.id = id;
            this.username = username;
            this.email = email;
            this.ageGroup = ageGroup;
            this.activityGroup = activityGroup;
            this.avatarUrl = avatarUrl;
            this.theme = theme;
            this.role = role != null ? role : "user";
        }

        public static Builder builder() { return new Builder(); }

        public static class Builder {
            private String token;
            private String id;
            private String username;
            private String email;
            private String ageGroup;
            private String activityGroup;
            private String avatarUrl;
            private String theme;
            private String role = "user";

            public Builder token(String token) { this.token = token; return this; }
            public Builder id(String id) { this.id = id; return this; }
            public Builder username(String username) { this.username = username; return this; }
            public Builder email(String email) { this.email = email; return this; }
            public Builder ageGroup(String ageGroup) { this.ageGroup = ageGroup; return this; }
            public Builder activityGroup(String activityGroup) { this.activityGroup = activityGroup; return this; }
            public Builder avatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; return this; }
            public Builder theme(String theme) { this.theme = theme; return this; }
            public Builder role(String role) { this.role = role; return this; }

            public AuthResponse build() {
                return new AuthResponse(token, id, username, email, ageGroup, activityGroup, avatarUrl, theme, role);
            }
        }

        public String getToken() { return token; }
        public void setToken(String token) { this.token = token; }

        public String getId() { return id; }
        public void setId(String id) { this.id = id; }

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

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
    }

    public static class UpdateProfileRequest {
        private String username;
        private LocalDate birthDate;
        private String activityGroup;
        private String avatarUrl;
        private String theme;

        public UpdateProfileRequest() {}
        public UpdateProfileRequest(String username, LocalDate birthDate, String activityGroup, String avatarUrl, String theme) {
            this.username = username;
            this.birthDate = birthDate;
            this.activityGroup = activityGroup;
            this.avatarUrl = avatarUrl;
            this.theme = theme;
        }

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }

        public LocalDate getBirthDate() { return birthDate; }
        public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }

        public String getActivityGroup() { return activityGroup; }
        public void setActivityGroup(String activityGroup) { this.activityGroup = activityGroup; }

        public String getAvatarUrl() { return avatarUrl; }
        public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

        public String getTheme() { return theme; }
        public void setTheme(String theme) { this.theme = theme; }
    }
}
