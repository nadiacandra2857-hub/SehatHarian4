package com.sehatharian.controller;

import com.sehatharian.dto.AdminDtos.RecipeRequest;
import com.sehatharian.dto.AdminDtos.UpdateRoleRequest;
import com.sehatharian.dto.AdminDtos.UserSummaryDto;
import com.sehatharian.dto.AdminDtos.WorkoutCategoryRequest;
import com.sehatharian.dto.AdminDtos.WorkoutMovementRequest;
import com.sehatharian.entity.RecipeMaster;
import com.sehatharian.entity.User;
import com.sehatharian.entity.WorkoutCategory;
import com.sehatharian.entity.WorkoutMaster;
import com.sehatharian.repository.RecipeRepository;
import com.sehatharian.repository.UserRepository;
import com.sehatharian.repository.WorkoutCategoryRepository;
import com.sehatharian.repository.WorkoutRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "*")
public class AdminController {

    private final RecipeRepository recipeRepository;
    private final WorkoutRepository workoutRepository;
    private final WorkoutCategoryRepository workoutCategoryRepository;
    private final UserRepository userRepository;

    public AdminController(RecipeRepository recipeRepository,
                           WorkoutRepository workoutRepository,
                           WorkoutCategoryRepository workoutCategoryRepository,
                           UserRepository userRepository) {
        this.recipeRepository = recipeRepository;
        this.workoutRepository = workoutRepository;
        this.workoutCategoryRepository = workoutCategoryRepository;
        this.userRepository = userRepository;
    }

    // ==========================================
    // 1. MANAJEMEN MENU MAKANAN & RESEP LENGKAP
    // ==========================================

    @PostMapping("/recipes")
    public ResponseEntity<RecipeMaster> createRecipe(@RequestBody RecipeRequest request) {
        String id = "r_" + UUID.randomUUID().toString().substring(0, 8);

        // Auto split first and last name if not provided
        String firstName = request.getFirstName();
        String lastName = request.getLastName();
        if (firstName == null || firstName.isBlank()) {
            String[] parts = (request.getName() != null) ? request.getName().trim().split("\\s+") : new String[]{"Menu", "Sehat"};
            firstName = parts[0];
            lastName = parts.length > 1 ? parts[parts.length - 1] : "";
        }

        RecipeMaster recipe = RecipeMaster.builder()
                .id(id)
                .name(request.getName())
                .firstName(firstName)
                .lastName(lastName != null ? lastName : "")
                .calories(request.getCalories() != null ? request.getCalories() : 350)
                .description(request.getDescription())
                .ageGroup(request.getAgeGroup() != null ? request.getAgeGroup() : "dewasa")
                .activityGroup(request.getActivityGroup() != null ? request.getActivityGroup() : "luar_rumah")
                .imageUrl(request.getImageUrl() != null && !request.getImageUrl().isBlank()
                        ? request.getImageUrl() : "/assets/ResepSehat/DatasetMakanan/Buddha_Bowl.png")
                .ingredientsText(request.getIngredientsText() != null ? request.getIngredientsText() : "")
                .instructionsText(request.getInstructionsText() != null ? request.getInstructionsText() : "")
                .build();

        return ResponseEntity.ok(recipeRepository.save(recipe));
    }

    @PutMapping("/recipes/{id}")
    public ResponseEntity<RecipeMaster> updateRecipe(@PathVariable String id, @RequestBody RecipeRequest request) {
        RecipeMaster recipe = recipeRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Resep tidak ditemukan: " + id));

        if (request.getName() != null) recipe.setName(request.getName());
        if (request.getFirstName() != null) recipe.setFirstName(request.getFirstName());
        if (request.getLastName() != null) recipe.setLastName(request.getLastName());
        if (request.getCalories() != null) recipe.setCalories(request.getCalories());
        if (request.getDescription() != null) recipe.setDescription(request.getDescription());
        if (request.getAgeGroup() != null) recipe.setAgeGroup(request.getAgeGroup());
        if (request.getActivityGroup() != null) recipe.setActivityGroup(request.getActivityGroup());
        if (request.getImageUrl() != null) recipe.setImageUrl(request.getImageUrl());
        if (request.getIngredientsText() != null) recipe.setIngredientsText(request.getIngredientsText());
        if (request.getInstructionsText() != null) recipe.setInstructionsText(request.getInstructionsText());

        return ResponseEntity.ok(recipeRepository.save(recipe));
    }

    @DeleteMapping("/recipes/{id}")
    public ResponseEntity<Map<String, String>> deleteRecipe(@PathVariable String id) {
        if (!recipeRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        recipeRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Resep berhasil dihapus"));
    }

    // ==========================================
    // 2. MANAJEMEN GERAKAN WORKOUT
    // ==========================================

    @PostMapping("/workouts")
    public ResponseEntity<WorkoutMaster> createWorkout(@RequestBody WorkoutMovementRequest request) {
        String id = "w_" + UUID.randomUUID().toString().substring(0, 8);

        String categoryLabel = request.getCategoryLabel();
        if (categoryLabel == null || categoryLabel.isBlank()) {
            categoryLabel = workoutCategoryRepository.findBySlug(request.getCategory())
                    .map(WorkoutCategory::getName)
                    .orElse(request.getCategory());
        }

        WorkoutMaster workout = WorkoutMaster.builder()
                .id(id)
                .name(request.getName())
                .category(request.getCategory())
                .categoryLabel(categoryLabel)
                .durationSeconds(request.getDurationSeconds() != null ? request.getDurationSeconds() : 45)
                .targetMuscle(request.getTargetMuscle())
                .videoUrl(request.getVideoUrl() != null && !request.getVideoUrl().isBlank()
                        ? request.getVideoUrl() : "/assets/Workout/DatasetAktivitas/DalamRumah/Sumo_Squad.mp4")
                .thumbnailUrl(request.getThumbnailUrl() != null && !request.getThumbnailUrl().isBlank()
                        ? request.getThumbnailUrl() : "/assets/dashboard/work1.png")
                .ageGroup(request.getAgeGroup() != null ? request.getAgeGroup() : "dewasa")
                .build();

        return ResponseEntity.ok(workoutRepository.save(workout));
    }

    @PutMapping("/workouts/{id}")
    public ResponseEntity<WorkoutMaster> updateWorkout(@PathVariable String id, @RequestBody WorkoutMovementRequest request) {
        WorkoutMaster workout = workoutRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Gerakan workout tidak ditemukan: " + id));

        if (request.getName() != null) workout.setName(request.getName());
        if (request.getCategory() != null) workout.setCategory(request.getCategory());
        if (request.getCategoryLabel() != null) workout.setCategoryLabel(request.getCategoryLabel());
        if (request.getDurationSeconds() != null) workout.setDurationSeconds(request.getDurationSeconds());
        if (request.getTargetMuscle() != null) workout.setTargetMuscle(request.getTargetMuscle());
        if (request.getVideoUrl() != null) workout.setVideoUrl(request.getVideoUrl());
        if (request.getThumbnailUrl() != null) workout.setThumbnailUrl(request.getThumbnailUrl());
        if (request.getAgeGroup() != null) workout.setAgeGroup(request.getAgeGroup());

        return ResponseEntity.ok(workoutRepository.save(workout));
    }

    @DeleteMapping("/workouts/{id}")
    public ResponseEntity<Map<String, String>> deleteWorkout(@PathVariable String id) {
        if (!workoutRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        workoutRepository.deleteById(id);
        return ResponseEntity.ok(Map.of("message", "Gerakan workout berhasil dihapus"));
    }

    // ==========================================
    // 3. MANAJEMEN JENIS / KATEGORI WORKOUT
    // ==========================================

    @PostMapping("/workout-categories")
    public ResponseEntity<WorkoutCategory> createWorkoutCategory(@RequestBody WorkoutCategoryRequest request) {
        String slug = request.getSlug();
        if (slug == null || slug.isBlank()) {
            slug = request.getName().toLowerCase().replaceAll("[^a-z0-9]+", "_");
        }

        if (workoutCategoryRepository.existsBySlug(slug)) {
            throw new RuntimeException("Jenis workout dengan slug '" + slug + "' sudah terdaftar");
        }

        String id = "cat_" + UUID.randomUUID().toString().substring(0, 8);

        WorkoutCategory category = WorkoutCategory.builder()
                .id(id)
                .slug(slug)
                .name(request.getName())
                .cardTitle(request.getCardTitle() != null ? request.getCardTitle() : "WORKOUT " + request.getName().toUpperCase())
                .description(request.getDescription())
                .imageUrl(request.getImageUrl() != null && !request.getImageUrl().isBlank()
                        ? request.getImageUrl() : "/assets/dashboard/work1.png")
                .isDefault(false)
                .createdAt(LocalDateTime.now())
                .build();

        return ResponseEntity.ok(workoutCategoryRepository.save(category));
    }

    @PutMapping("/workout-categories/{id}")
    public ResponseEntity<WorkoutCategory> updateWorkoutCategory(@PathVariable String id, @RequestBody WorkoutCategoryRequest request) {
        WorkoutCategory category = workoutCategoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Jenis workout tidak ditemukan: " + id));

        if (request.getName() != null) category.setName(request.getName());
        if (request.getCardTitle() != null) category.setCardTitle(request.getCardTitle());
        if (request.getDescription() != null) category.setDescription(request.getDescription());
        if (request.getImageUrl() != null) category.setImageUrl(request.getImageUrl());

        return ResponseEntity.ok(workoutCategoryRepository.save(category));
    }

    @DeleteMapping("/workout-categories/{id}")
    public ResponseEntity<Map<String, String>> deleteWorkoutCategory(@PathVariable String id) {
        WorkoutCategory category = workoutCategoryRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Jenis workout tidak ditemukan: " + id));

        if (Boolean.TRUE.equals(category.getIsDefault())) {
            throw new RuntimeException("Kategori bawaan sistem tidak dapat dihapus");
        }

        workoutCategoryRepository.delete(category);
        return ResponseEntity.ok(Map.of("message", "Jenis workout berhasil dihapus"));
    }

    // ==========================================
    // 4. MELIHAT DAFTAR AKUN YANG MENDAFTAR
    // ==========================================

    @GetMapping("/users")
    public ResponseEntity<List<UserSummaryDto>> getAllRegisteredUsers() {
        List<UserSummaryDto> users = userRepository.findAll().stream()
                .map(u -> new UserSummaryDto(
                        u.getId(),
                        u.getUsername(),
                        u.getEmail(),
                        u.getBirthDate(),
                        u.getAgeGroup(),
                        u.getActivityGroup(),
                        u.getAvatarUrl(),
                        u.getRole() != null ? u.getRole() : "user",
                        u.getCreatedAt()
                ))
                .toList();

        return ResponseEntity.ok(users);
    }

    @PatchMapping("/users/{id}/role")
    public ResponseEntity<UserSummaryDto> updateUserRole(@PathVariable String id, @RequestBody UpdateRoleRequest request) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Pengguna tidak ditemukan: " + id));

        user.setRole(request.getRole());
        userRepository.save(user);

        return ResponseEntity.ok(new UserSummaryDto(
                user.getId(),
                user.getUsername(),
                user.getEmail(),
                user.getBirthDate(),
                user.getAgeGroup(),
                user.getActivityGroup(),
                user.getAvatarUrl(),
                user.getRole(),
                user.getCreatedAt()
        ));
    }
}
