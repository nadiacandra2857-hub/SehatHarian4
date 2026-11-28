package com.sehatharian.repository;

import com.sehatharian.entity.RecipeMaster;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecipeRepository extends JpaRepository<RecipeMaster, String> {
    List<RecipeMaster> findByAgeGroup(String ageGroup);
    List<RecipeMaster> findByActivityGroup(String activityGroup);
    List<RecipeMaster> findByAgeGroupAndActivityGroup(String ageGroup, String activityGroup);
}
