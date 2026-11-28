package com.sehatharian.dto;

import java.time.LocalDate;
import java.time.LocalDateTime;

public class AdminDtos {

    // Recipe Request DTO
    public static class RecipeRequest {
        private String name;
        private String firstName;
        private String lastName;
        private Integer calories;
        private String description;
        private String ageGroup;
        private String activityGroup;
        private String imageUrl;
        private String ingredientsText;
        private String instructionsText;

        public RecipeRequest() {}

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }

        public String getFirstName() { return firstName; }
        public void setFirstName(String firstName) { this.firstName = firstName; }

        public String getLastName() { return lastName; }
        public void setLastName(String lastName) { this.lastName = lastName; }

        public Integer getCalories() { return calories; }
        public void setCalories(Integer calories) { this.calories = calories; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public String getAgeGroup() { return ageGroup; }
        public void setAgeGroup(String ageGroup) { this.ageGroup = ageGroup; }

        public String getActivityGroup() { return activityGroup; }
        public void setActivityGroup(String activityGroup) { this.activityGroup = activityGroup; }

        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

        public String getIngredientsText() { return ingredientsText; }
        public void setIngredientsText(String ingredientsText) { this.ingredientsText = ingredientsText; }

        public String getInstructionsText() { return instructionsText; }
        public void setInstructionsText(String instructionsText) { this.instructionsText = instructionsText; }
    }

    // Workout Movement Request DTO
    public static class WorkoutMovementRequest {
        private String name;
        private String category;
        private String categoryLabel;
        private Integer durationSeconds;
        private String targetMuscle;
        private String videoUrl;
        private String thumbnailUrl;
        private String ageGroup;

        public WorkoutMovementRequest() {}

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }

        public String getCategory() { return category; }
        public void setCategory(String category) { this.category = category; }

        public String getCategoryLabel() { return categoryLabel; }
        public void setCategoryLabel(String categoryLabel) { this.categoryLabel = categoryLabel; }

        public Integer getDurationSeconds() { return durationSeconds; }
        public void setDurationSeconds(Integer durationSeconds) { this.durationSeconds = durationSeconds; }

        public String getTargetMuscle() { return targetMuscle; }
        public void setTargetMuscle(String targetMuscle) { this.targetMuscle = targetMuscle; }

        public String getVideoUrl() { return videoUrl; }
        public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }

        public String getThumbnailUrl() { return thumbnailUrl; }
        public void setThumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; }

        public String getAgeGroup() { return ageGroup; }
        public void setAgeGroup(String ageGroup) { this.ageGroup = ageGroup; }
    }

    // Workout Category Request DTO
    public static class WorkoutCategoryRequest {
        private String slug;
        private String name;
        private String cardTitle;
        private String description;
        private String imageUrl;

        public WorkoutCategoryRequest() {}

        public String getSlug() { return slug; }
        public void setSlug(String slug) { this.slug = slug; }

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }

        public String getCardTitle() { return cardTitle; }
        public void setCardTitle(String cardTitle) { this.cardTitle = cardTitle; }

        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }

        public String getImageUrl() { return imageUrl; }
        public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
    }

    // User Role Update Request
    public static class UpdateRoleRequest {
        private String role; // 'admin' / 'user'

        public UpdateRoleRequest() {}
        public UpdateRoleRequest(String role) { this.role = role; }

        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }
    }

    // User Summary for Admin View
    public static class UserSummaryDto {
        private String id;
        private String username;
        private String email;
        private LocalDate birthDate;
        private String ageGroup;
        private String activityGroup;
        private String avatarUrl;
        private String role;
        private LocalDateTime createdAt;

        public UserSummaryDto() {}
        public UserSummaryDto(String id, String username, String email, LocalDate birthDate,
                              String ageGroup, String activityGroup, String avatarUrl, String role, LocalDateTime createdAt) {
            this.id = id;
            this.username = username;
            this.email = email;
            this.birthDate = birthDate;
            this.ageGroup = ageGroup;
            this.activityGroup = activityGroup;
            this.avatarUrl = avatarUrl;
            this.role = role;
            this.createdAt = createdAt;
        }

        public String getId() { return id; }
        public void setId(String id) { this.id = id; }

        public String getUsername() { return username; }
        public void setUsername(String username) { this.username = username; }

        public String getEmail() { return email; }
        public void setEmail(String email) { this.email = email; }

        public LocalDate getBirthDate() { return birthDate; }
        public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }

        public String getAgeGroup() { return ageGroup; }
        public void setAgeGroup(String ageGroup) { this.ageGroup = ageGroup; }

        public String getActivityGroup() { return activityGroup; }
        public void setActivityGroup(String activityGroup) { this.activityGroup = activityGroup; }

        public String getAvatarUrl() { return avatarUrl; }
        public void setAvatarUrl(String avatarUrl) { this.avatarUrl = avatarUrl; }

        public String getRole() { return role; }
        public void setRole(String role) { this.role = role; }

        public LocalDateTime getCreatedAt() { return createdAt; }
        public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    }
}
