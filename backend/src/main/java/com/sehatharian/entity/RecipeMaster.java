package com.sehatharian.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "recipe_master")
public class RecipeMaster {

    @Id
    private String id;

    @Column(nullable = false, length = 100)
    private String name;

    @Column(name = "first_name", nullable = false, length = 50)
    private String firstName;

    @Column(name = "last_name", nullable = false, length = 50)
    private String lastName;

    @Column(nullable = false)
    private Integer calories;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "age_group", nullable = false, length = 20)
    private String ageGroup;

    @Column(name = "activity_group", nullable = false, length = 30)
    private String activityGroup;

    @Column(name = "image_url", nullable = false)
    private String imageUrl;

    @Column(name = "ingredients_text", columnDefinition = "TEXT", nullable = false)
    private String ingredientsText;

    @Column(name = "instructions_text", columnDefinition = "TEXT", nullable = false)
    private String instructionsText;

    public RecipeMaster() {}

    public RecipeMaster(String id, String name, String firstName, String lastName, Integer calories,
                        String description, String ageGroup, String activityGroup, String imageUrl,
                        String ingredientsText, String instructionsText) {
        this.id = id;
        this.name = name;
        this.firstName = firstName;
        this.lastName = lastName;
        this.calories = calories;
        this.description = description;
        this.ageGroup = ageGroup;
        this.activityGroup = activityGroup;
        this.imageUrl = imageUrl;
        this.ingredientsText = ingredientsText;
        this.instructionsText = instructionsText;
    }

    public static Builder builder() {
        return new Builder();
    }

    public static class Builder {
        private String id;
        private String name;
        private String firstName;
        private String lastName;
        private Integer calories;
        private String description;
        private String ageGroup;
        private String activityGroup;
        private String imageUrl;
        private String ingredientsText;
        private String instructionsText;

        public Builder id(String id) { this.id = id; return this; }
        public Builder name(String name) { this.name = name; return this; }
        public Builder firstName(String firstName) { this.firstName = firstName; return this; }
        public Builder lastName(String lastName) { this.lastName = lastName; return this; }
        public Builder calories(Integer calories) { this.calories = calories; return this; }
        public Builder description(String description) { this.description = description; return this; }
        public Builder ageGroup(String ageGroup) { this.ageGroup = ageGroup; return this; }
        public Builder activityGroup(String activityGroup) { this.activityGroup = activityGroup; return this; }
        public Builder imageUrl(String imageUrl) { this.imageUrl = imageUrl; return this; }
        public Builder ingredientsText(String ingredientsText) { this.ingredientsText = ingredientsText; return this; }
        public Builder instructionsText(String instructionsText) { this.instructionsText = instructionsText; return this; }

        public RecipeMaster build() {
            return new RecipeMaster(id, name, firstName, lastName, calories, description, ageGroup, activityGroup, imageUrl, ingredientsText, instructionsText);
        }
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }

    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }

    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }

    public Integer getCalories() { return calories; }
    public void setCalories(Integer calories) { this.calories = calories; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getAgeGroup() { return ageGroup; }
    public void setAgeGroup(String ageGroup) { this.ageGroup = ageGroup; }

    public String getActivityGroup() { return activityGroup; }
    public void setActivityGroup(String activityGroup) { this.activityGroup = activityGroup; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public String getIngredientsText() { return ingredientsText; }
    public void setIngredientsText(String ingredientsText) { this.ingredientsText = ingredientsText; }

    public String getInstructionsText() { return instructionsText; }
    public void setInstructionsText(String instructionsText) { this.instructionsText = instructionsText; }
}
