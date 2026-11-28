package com.sehatharian.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "workout_history")
public class WorkoutHistory {

    @Id
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "workout_id", nullable = false)
    private WorkoutMaster workout;

    @Column(name = "duration_played_seconds", nullable = false)
    private Integer durationPlayedSeconds;

    @Column(nullable = false)
    private Boolean completed = true;

    @Column(name = "recorded_date", nullable = false)
    private LocalDate recordedDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public WorkoutHistory() {}

    public WorkoutHistory(String id, User user, WorkoutMaster workout, Integer durationPlayedSeconds, Boolean completed, LocalDate recordedDate, LocalDateTime createdAt) {
        this.id = id;
        this.user = user;
        this.workout = workout;
        this.durationPlayedSeconds = durationPlayedSeconds;
        this.completed = completed != null ? completed : true;
        this.recordedDate = recordedDate;
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public WorkoutMaster getWorkout() { return workout; }
    public void setWorkout(WorkoutMaster workout) { this.workout = workout; }

    public Integer getDurationPlayedSeconds() { return durationPlayedSeconds; }
    public void setDurationPlayedSeconds(Integer durationPlayedSeconds) { this.durationPlayedSeconds = durationPlayedSeconds; }

    public Boolean getCompleted() { return completed; }
    public void setCompleted(Boolean completed) { this.completed = completed; }

    public LocalDate getRecordedDate() { return recordedDate; }
    public void setRecordedDate(LocalDate recordedDate) { this.recordedDate = recordedDate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
