package com.sehatharian.repository;

import com.sehatharian.entity.WorkoutMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface WorkoutRepository extends JpaRepository<WorkoutMaster, String> {
    List<WorkoutMaster> findByCategory(String category);
    List<WorkoutMaster> findByAgeGroup(String ageGroup);
}
