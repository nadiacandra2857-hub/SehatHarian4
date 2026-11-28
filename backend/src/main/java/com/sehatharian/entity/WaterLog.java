package com.sehatharian.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "water_log")
public class WaterLog {

    @Id
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "amount_ml", nullable = false)
    private Integer amountMl;

    @Column(name = "time_logged", nullable = false, length = 10)
    private String timeLogged;

    @Column(length = 100)
    private String label;

    @Column(name = "log_date", nullable = false)
    private LocalDate logDate;

    @Column(name = "created_at")
    private LocalDateTime createdAt = LocalDateTime.now();

    public WaterLog() {}

    public WaterLog(String id, User user, Integer amountMl, String timeLogged, String label, LocalDate logDate, LocalDateTime createdAt) {
        this.id = id;
        this.user = user;
        this.amountMl = amountMl;
        this.timeLogged = timeLogged;
        this.label = label;
        this.logDate = logDate;
        this.createdAt = createdAt != null ? createdAt : LocalDateTime.now();
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String id;
        private User user;
        private Integer amountMl;
        private String timeLogged;
        private String label;
        private LocalDate logDate;
        private LocalDateTime createdAt = LocalDateTime.now();

        public Builder id(String id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder amountMl(Integer amountMl) { this.amountMl = amountMl; return this; }
        public Builder timeLogged(String timeLogged) { this.timeLogged = timeLogged; return this; }
        public Builder label(String label) { this.label = label; return this; }
        public Builder logDate(LocalDate logDate) { this.logDate = logDate; return this; }
        public Builder createdAt(LocalDateTime createdAt) { this.createdAt = createdAt; return this; }

        public WaterLog build() {
            return new WaterLog(id, user, amountMl, timeLogged, label, logDate, createdAt);
        }
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Integer getAmountMl() { return amountMl; }
    public void setAmountMl(Integer amountMl) { this.amountMl = amountMl; }

    public String getTimeLogged() { return timeLogged; }
    public void setTimeLogged(String timeLogged) { this.timeLogged = timeLogged; }

    public String getLabel() { return label; }
    public void setLabel(String label) { this.label = label; }

    public LocalDate getLogDate() { return logDate; }
    public void setLogDate(LocalDate logDate) { this.logDate = logDate; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
