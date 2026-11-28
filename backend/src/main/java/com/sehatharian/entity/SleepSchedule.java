package com.sehatharian.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "sleep_schedule", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id"})
})
public class SleepSchedule {

    @Id
    private String id;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "sleep_time", nullable = false, length = 10)
    private String sleepTime = "22:00";

    @Column(name = "wake_time", nullable = false, length = 10)
    private String wakeTime = "06:00";

    @Column(name = "sleep_ringtone", length = 50)
    private String sleepRingtone = "calm_waves";

    @Column(name = "wake_ringtone", length = 50)
    private String wakeRingtone = "gentle_chime";

    @Column(name = "total_sleep_hours", nullable = false)
    private Double totalSleepHours = 8.0;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public SleepSchedule() {}

    public SleepSchedule(String id, User user, String sleepTime, String wakeTime,
                         String sleepRingtone, String wakeRingtone, Double totalSleepHours, LocalDateTime updatedAt) {
        this.id = id;
        this.user = user;
        this.sleepTime = sleepTime != null ? sleepTime : "22:00";
        this.wakeTime = wakeTime != null ? wakeTime : "06:00";
        this.sleepRingtone = sleepRingtone != null ? sleepRingtone : "calm_waves";
        this.wakeRingtone = wakeRingtone != null ? wakeRingtone : "gentle_chime";
        this.totalSleepHours = totalSleepHours != null ? totalSleepHours : 8.0;
        this.updatedAt = updatedAt != null ? updatedAt : LocalDateTime.now();
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String id;
        private User user;
        private String sleepTime = "22:00";
        private String wakeTime = "06:00";
        private String sleepRingtone = "calm_waves";
        private String wakeRingtone = "gentle_chime";
        private Double totalSleepHours = 8.0;
        private LocalDateTime updatedAt = LocalDateTime.now();

        public Builder id(String id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder sleepTime(String sleepTime) { this.sleepTime = sleepTime; return this; }
        public Builder wakeTime(String wakeTime) { this.wakeTime = wakeTime; return this; }
        public Builder sleepRingtone(String sleepRingtone) { this.sleepRingtone = sleepRingtone; return this; }
        public Builder wakeRingtone(String wakeRingtone) { this.wakeRingtone = wakeRingtone; return this; }
        public Builder totalSleepHours(Double totalSleepHours) { this.totalSleepHours = totalSleepHours; return this; }
        public Builder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public SleepSchedule build() {
            return new SleepSchedule(id, user, sleepTime, wakeTime, sleepRingtone, wakeRingtone, totalSleepHours, updatedAt);
        }
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getSleepTime() { return sleepTime; }
    public void setSleepTime(String sleepTime) { this.sleepTime = sleepTime; }

    public String getWakeTime() { return wakeTime; }
    public void setWakeTime(String wakeTime) { this.wakeTime = wakeTime; }

    public String getSleepRingtone() { return sleepRingtone; }
    public void setSleepRingtone(String sleepRingtone) { this.sleepRingtone = sleepRingtone; }

    public String getWakeRingtone() { return wakeRingtone; }
    public void setWakeRingtone(String wakeRingtone) { this.wakeRingtone = wakeRingtone; }

    public Double getTotalSleepHours() { return totalSleepHours; }
    public void setTotalSleepHours(Double totalSleepHours) { this.totalSleepHours = totalSleepHours; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
