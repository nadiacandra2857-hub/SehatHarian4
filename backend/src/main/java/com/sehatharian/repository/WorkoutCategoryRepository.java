package com.sehatharian.repository;

import com.sehatharian.entity.WorkoutCategory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WorkoutCategoryRepository extends JpaRepository<WorkoutCategory, String> {
    Optional<WorkoutCategory> findBySlug(String slug);
    boolean existsBySlug(String slug);
}
