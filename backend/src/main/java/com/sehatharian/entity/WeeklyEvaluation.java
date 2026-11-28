package com.sehatharian.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "weekly_evaluation")
public class WeeklyEvaluation {

    @Id
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "week_start", nullable = false)
    private LocalDate weekStart;

    @Column(name = "avg_water_ml", nullable = false)
    private Integer avgWaterMl;

    @Column(name = "avg_sleep_hours", nullable = false)
    private Double avgSleepHours;

    @Column(name = "total_workout_minutes", nullable = false)
    private Integer totalWorkoutMinutes;

    @Column(name = "sleep_flag_warning", nullable = false)
    private Boolean sleepFlagWarning = false;

    @Column(name = "evaluation_notes", columnDefinition = "TEXT", nullable = false)
    private String evaluationNotes;

    @Column(name = "solution_notes", columnDefinition = "TEXT")
    private String solutionNotes;

    @Column(name = "motivation_quote", columnDefinition = "TEXT")
    private String motivationQuote;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public WeeklyEvaluation() {}

    public WeeklyEvaluation(String id, User user, LocalDate weekStart, Integer avgWaterMl, Double avgSleepHours,
                            Integer totalWorkoutMinutes, Boolean sleepFlagWarning, String evaluationNotes,
                            String solutionNotes, String motivationQuote, LocalDateTime createdAt) {
        this.id = id;
        this.user = user;
        this.weekStart = weekStart;
        this.avgWaterMl = avgWaterMl;
        this.avgSleepHours = avgSleepHours;
        this.totalWorkoutMinutes = totalWorkoutMinutes;
        this.sleepFlagWarning = sleepFlagWarning != null ? sleepFlagWarning : false;
        this.evaluationNotes = evaluationNotes;
        this.solutionNotes = solutionNotes;
        this.motivationQuote = motivationQuote;
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String id;
        private User user;
        private LocalDate weekStart;
        private Integer avgWaterMl;
        private Double avgSleepHours;
        private Integer totalWorkoutMinutes;
        private Boolean sleepFlagWarning = false;
        private String evaluationNotes;
        private String solutionNotes;
        private String motivationQuote;
        private LocalDateTime createdAt = LocalDateTime.now();

        public Builder id(String id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder weekStart(LocalDate weekStart) { this.weekStart = weekStart; return this; }
        public Builder avgWaterMl(Integer avgWaterMl) { this.avgWaterMl = avgWaterMl; return this; }
        public Builder avgSleepHours(Double avgSleepHours) { this.avgSleepHours = avgSleepHours; return this; }
        public Builder totalWorkoutMinutes(Integer totalWorkoutMinutes) { this.totalWorkoutMinutes = totalWorkoutMinutes; return this; }
        public Builder sleepFlagWarning(Boolean sleepFlagWarning) { this.sleepFlagWarning = sleepFlagWarning; return this; }
        public Builder evaluationNotes(String evaluationNotes) { this.evaluationNotes = evaluationNotes; return this; }
        public Builder solutionNotes(String solutionNotes) { this.solutionNotes = solutionNotes; return this; }
        public Builder motivationQuote(String motivationQuote) { this.motivationQuote = motivationQuote; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public WeeklyEvaluation build() {
            return new WeeklyEvaluation(id, user, weekStart, avgWaterMl, avgSleepHours, totalWorkoutMinutes, sleepFlagWarning, evaluationNotes, solutionNotes, motivationQuote, createdAt);
        }
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public LocalDate getWeekStart() { return weekStart; }
    public void setWeekStart(LocalDate weekStart) { this.weekStart = weekStart; }

    public Integer getAvgWaterMl() { return avgWaterMl; }
    public void setAvgWaterMl(Integer avgWaterMl) { this.avgWaterMl = avgWaterMl; }

    public Double getAvgSleepHours() { return avgSleepHours; }
    public void setAvgSleepHours(Double avgSleepHours) { this.avgSleepHours = avgSleepHours; }

    public Integer getTotalWorkoutMinutes() { return totalWorkoutMinutes; }
    public void setTotalWorkoutMinutes(Integer totalWorkoutMinutes) { this.totalWorkoutMinutes = totalWorkoutMinutes; }

    public Boolean getSleepFlagWarning() { return sleepFlagWarning; }
    public void setSleepFlagWarning(Boolean sleepFlagWarning) { this.sleepFlagWarning = sleepFlagWarning; }

    public String getEvaluationNotes() { return evaluationNotes; }
    public void setEvaluationNotes(String evaluationNotes) { this.evaluationNotes = evaluationNotes; }

    public String getSolutionNotes() { return solutionNotes; }
    public void setSolutionNotes(String solutionNotes) { this.solutionNotes = solutionNotes; }

    public String getMotivationQuote() { return motivationQuote; }
    public void setMotivationQuote(String motivationQuote) { this.motivationQuote = motivationQuote; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
