package com.sehatharian.repository;

import com.sehatharian.entity.WeeklyEvaluation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface WeeklyEvaluationRepository extends JpaRepository<WeeklyEvaluation, String> {
    Optional<WeeklyEvaluation> findTopByUserIdOrderByWeekStartDesc(String userId);
}
