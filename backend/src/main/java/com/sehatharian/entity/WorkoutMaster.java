package com.sehatharian.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "workout_master")
public class WorkoutMaster {

    @Id
    private String id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(nullable = false, length = 50)
    private String category; // 'didalam_rumah', 'diluar_rumah', 'khusus_lansia'

    @Column(name = "category_label", nullable = false, length = 100)
    private String categoryLabel;

    @Column(name = "duration_seconds", nullable = false)
    private Integer durationSeconds = 45;

    @Column(name = "target_muscle", length = 100)
    private String targetMuscle;

    @Column(name = "video_url", nullable = false)
    private String videoUrl;

    @Column(name = "thumbnail_url", nullable = false)
    private String thumbnailUrl;

    @Column(name = "age_group", length = 20)
    private String ageGroup = "dewasa";

    public WorkoutMaster() {}

    public WorkoutMaster(String id, String name, String category, String categoryLabel,
                         Integer durationSeconds, String targetMuscle, String videoUrl, String thumbnailUrl, String ageGroup) {
        this.id = id;
        this.name = name;
        this.category = category;
        this.categoryLabel = categoryLabel;
        this.durationSeconds = durationSeconds != null ? durationSeconds : 45;
        this.targetMuscle = targetMuscle;
        this.videoUrl = videoUrl;
        this.thumbnailUrl = thumbnailUrl;
        this.ageGroup = ageGroup != null ? ageGroup : "dewasa";
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String id;
        private String name;
        private String category;
        private String categoryLabel;
        private Integer durationSeconds = 45;
        private String targetMuscle;
        private String videoUrl;
        private String thumbnailUrl;
        private String ageGroup = "dewasa";

        public Builder id(String id) { this.id = id; return this; }
        public Builder name(String name) { this.name = name; return this; }
        public Builder category(String category) { this.category = category; return this; }
        public Builder categoryLabel(String categoryLabel) { this.categoryLabel = categoryLabel; return this; }
        public Builder durationSeconds(Integer durationSeconds) { this.durationSeconds = durationSeconds; return this; }
        public Builder targetMuscle(String targetMuscle) { this.targetMuscle = targetMuscle; return this; }
        public Builder videoUrl(String videoUrl) { this.videoUrl = videoUrl; return this; }
        public Builder thumbnailUrl(String thumbnailUrl) { this.thumbnailUrl = thumbnailUrl; return this; }
        public Builder ageGroup(String ageGroup) { this.ageGroup = ageGroup; return this; }

        public WorkoutMaster build() {
            return new WorkoutMaster(id, name, category, categoryLabel, durationSeconds, targetMuscle, videoUrl, thumbnailUrl, ageGroup);
        }
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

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
