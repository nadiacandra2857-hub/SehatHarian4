package com.sehatharian.controller;

import com.sehatharian.entity.RecipeMaster;
import com.sehatharian.entity.WorkoutCategory;
import com.sehatharian.entity.WorkoutMaster;
import com.sehatharian.repository.RecipeRepository;
import com.sehatharian.repository.WorkoutCategoryRepository;
import com.sehatharian.repository.WorkoutRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ContentController {

    private final WorkoutRepository workoutRepository;
    private final RecipeRepository recipeRepository;
    private final WorkoutCategoryRepository workoutCategoryRepository;

    public ContentController(WorkoutRepository workoutRepository,
                             RecipeRepository recipeRepository,
                             WorkoutCategoryRepository workoutCategoryRepository) {
        this.workoutRepository = workoutRepository;
        this.recipeRepository = recipeRepository;
        this.workoutCategoryRepository = workoutCategoryRepository;
    }

    @GetMapping("/workouts")
    public ResponseEntity<List<WorkoutMaster>> getWorkouts(@RequestParam(required = false) String category) {
        if (category != null && !category.isBlank()) {
            return ResponseEntity.ok(workoutRepository.findByCategory(category));
        }
        return ResponseEntity.ok(workoutRepository.findAll());
    }

    @GetMapping("/recipes")
    public ResponseEntity<List<RecipeMaster>> getRecipes(@RequestParam(required = false) String ageGroup,
                                                         @RequestParam(required = false) String activityGroup) {
        if (ageGroup != null && activityGroup != null) {
            return ResponseEntity.ok(recipeRepository.findByAgeGroupAndActivityGroup(ageGroup, activityGroup));
        } else if (ageGroup != null) {
            return ResponseEntity.ok(recipeRepository.findByAgeGroup(ageGroup));
        } else if (activityGroup != null) {
            return ResponseEntity.ok(recipeRepository.findByActivityGroup(activityGroup));
        }
        return ResponseEntity.ok(recipeRepository.findAll());
    }

    @GetMapping("/workout-categories")
    public ResponseEntity<List<WorkoutCategory>> getWorkoutCategories() {
        return ResponseEntity.ok(workoutCategoryRepository.findAll());
    }
}
