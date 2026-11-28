package com.sehatharian.entity;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Table(name = "water_target", uniqueConstraints = {
    @UniqueConstraint(columnNames = {"user_id", "target_date"})
})
public class WaterTarget {

    @Id
    private String id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "target_ml", nullable = false)
    private Integer targetMl = 2000;

    @Column(name = "cup_size_ml", nullable = false)
    private Integer cupSizeMl = 200;

    @Column(name = "is_locked", nullable = false)
    private Boolean isLocked = false;

    @Column(name = "target_date", nullable = false)
    private LocalDate targetDate;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt = LocalDateTime.now();

    public WaterTarget() {}

    public WaterTarget(String id, User user, Integer targetMl, Integer cupSizeMl, Boolean isLocked, LocalDate targetDate, LocalDateTime updatedAt) {
        this.id = id;
        this.user = user;
        this.targetMl = targetMl != null ? targetMl : 2000;
        this.cupSizeMl = cupSizeMl != null ? cupSizeMl : 200;
        this.isLocked = isLocked != null ? isLocked : false;
        this.targetDate = targetDate;
        this.updatedAt = updatedAt != null ? updatedAt : LocalDateTime.now();
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String id;
        private User user;
        private Integer targetMl = 2000;
        private Integer cupSizeMl = 200;
        private Boolean isLocked = false;
        private LocalDate targetDate;
        private LocalDateTime updatedAt = LocalDateTime.now();

        public Builder id(String id) { this.id = id; return this; }
        public Builder user(User user) { this.user = user; return this; }
        public Builder targetMl(Integer targetMl) { this.targetMl = targetMl; return this; }
        public Builder cupSizeMl(Integer cupSizeMl) { this.cupSizeMl = cupSizeMl; return this; }
        public Builder isLocked(Boolean isLocked) { this.isLocked = isLocked; return this; }
        public Builder targetDate(LocalDate targetDate) { this.targetDate = targetDate; return this; }
        public Builder updatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; return this; }

        public WaterTarget build() {
            return new WaterTarget(id, user, targetMl, cupSizeMl, isLocked, targetDate, updatedAt);
        }
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public Integer getTargetMl() { return targetMl; }
    public void setTargetMl(Integer targetMl) { this.targetMl = targetMl; }

    public Integer getCupSizeMl() { return cupSizeMl; }
    public void setCupSizeMl(Integer cupSizeMl) { this.cupSizeMl = cupSizeMl; }

    public Boolean getIsLocked() { return isLocked; }
    public void setIsLocked(Boolean isLocked) { this.isLocked = isLocked; }

    public LocalDate getTargetDate() { return targetDate; }
    public void setTargetDate(LocalDate targetDate) { this.targetDate = targetDate; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
