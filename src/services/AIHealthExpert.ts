import { supabase } from '../lib/supabase';

interface UserProfile {
  physique_goal: string;
  current_weight: number;
  goal_weight: number;
  height_cm: number;
  age: number;
  gender: string;
  activity_level: number;
  workout_experience: string;
  dietary_preferences: string[];
  current_diet: string;
  fast_start_time: string;
  fast_end_time: string;
  workout_schedule: any;
  training_experience: string;
  equipment_access: string[];
  time_per_workout: number;
  stress_level: string;
  sleep_hours: number;
  health_conditions: string[];
  injuries: string[];
}

interface HealthRecommendation {
  workout: {
    type: string;
    focus: string;
    intensity: string;
    duration: number;
    frequency: number;
    notes: string;
  };
  nutrition: {
    calorie_target: number;
    protein_target: number;
    macros: {
      protein: number;
      carbs: number;
      fats: number;
    };
    meal_timing: string;
    notes: string;
  };
  lifestyle: {
    sleep_recommendation: string;
    stress_management: string;
    activity_suggestions: string[];
  };
  modifications: string[];
}

class AIHealthExpert {
  private static instance: AIHealthExpert;
  
  private constructor() {}

  public static getInstance(): AIHealthExpert {
    if (!AIHealthExpert.instance) {
      AIHealthExpert.instance = new AIHealthExpert();
    }
    return AIHealthExpert.instance;
  }

  async generateRecommendations(userProfile: UserProfile): Promise<HealthRecommendation> {
    // Calculate BMR based on Mifflin-St Jeor Equation
    const bmr = userProfile.gender === 'male'
      ? (10 * userProfile.current_weight) + (6.25 * userProfile.height_cm) - (5 * userProfile.age) + 5
      : (10 * userProfile.current_weight) + (6.25 * userProfile.height_cm) - (5 * userProfile.age) - 161;

    // Adjust for physique goal
    let goalMultiplier = 1.0;
    let proteinFactor = 2.0; // g per kg body weight
    let focus = 'strength';
    let workoutType = 'RPT';
    let intensity = 'high';

    switch(userProfile.physique_goal) {
      case 'warrior':
        goalMultiplier = 0.82; // Cutting phase
        focus = 'strength and leanness';
        workoutType = 'RPT (Reverse Pyramid Training)';
        intensity = 'high';
        proteinFactor = 2.2;
        break;
      case 'greek_god':
        goalMultiplier = 0.87; // Moderate cutting
        focus = 'balanced strength and size';
        workoutType = 'RPT with moderate volume';
        intensity = 'moderate-high';
        proteinFactor = 2.0;
        break;
      case 'superhero':
        goalMultiplier = 1.05; // Bulking phase
        focus = 'hypertrophy and size';
        workoutType = 'RPT with hypertrophy focus';
        intensity = 'moderate';
        proteinFactor = 2.2;
        break;
      default:
        goalMultiplier = 0.95; // Maintenance
        focus = 'maintenance';
        workoutType = 'Mixed training';
        intensity = 'moderate';
        proteinFactor = 2.0;
    }

    // Calculate TDEE (Total Daily Energy Expenditure)
    const activityMultiplier = this.getActivityMultiplier(userProfile.activity_level, userProfile.stress_level, userProfile.sleep_hours.toString());
    const tdee = bmr * activityMultiplier;
    const calorieTarget = Math.round(tdee * goalMultiplier);

    // Calculate macros
    const proteinTarget = Math.round(userProfile.current_weight * proteinFactor);
    const fatPercentage = this.getFatPercentage(userProfile.physique_goal, userProfile.current_weight);
    const fatCalories = calorieTarget * fatPercentage;
    const fatTarget = Math.round(fatCalories / 9); // 9 calories per gram of fat
    const carbTarget = Math.round((calorieTarget - (proteinTarget * 4) - (fatTarget * 9)) / 4); // 4 calories per gram of carbs

    // Workout recommendations
    const workoutFrequency = userProfile.activity_level;
    const duration = Math.min(userProfile.time_per_workout, 60);

    // Lifestyle recommendations based on profile
    const sleepRecommendation = this.getSleepRecommendation(userProfile.sleep_hours.toString());
    const stressManagement = this.getStressManagementRecommendation(userProfile.stress_level);
    const activitySuggestions = this.getActivitySuggestions(userProfile.health_conditions, userProfile.injuries);

    // Generate modifications based on limitations
    const modifications = this.generateModifications(userProfile.health_conditions, userProfile.injuries, userProfile.equipment_access);

    return {
      workout: {
        type: workoutType,
        focus: focus,
        intensity: intensity,
        duration: duration,
        frequency: workoutFrequency,
        notes: `Focus on compound movements. ${this.getWorkoutNotes(userProfile.physique_goal, userProfile.workout_experience)}`
      },
      nutrition: {
        calorie_target: calorieTarget,
        protein_target: proteinTarget,
        macros: {
          protein: proteinTarget,
          carbs: carbTarget,
          fats: fatTarget
        },
        meal_timing: `Intermittent fast: ${userProfile.fast_end_time} - ${userProfile.fast_start_time}`,
        notes: `Focus on whole foods. Protein from lean meats, fish, eggs, and legumes.`
      },
      lifestyle: {
        sleep_recommendation: sleepRecommendation,
        stress_management: stressManagement,
        activity_suggestions: activitySuggestions
      },
      modifications: modifications
    };
  }

  private getActivityMultiplier(activityLevel: number, stressLevel: string, sleepHours: string): number {
    let multiplier = 1.375; // Moderately active

    // Adjust based on activity level
    switch(activityLevel) {
      case 1: multiplier = 1.2; break; // Sedentary
      case 2: multiplier = 1.375; break; // Lightly active
      case 3: multiplier = 1.55; break; // Moderately active
      case 4: multiplier = 1.725; break; // Very active
      default: multiplier = 1.375;
    }

    // Adjust based on stress
    if (stressLevel === 'high') multiplier *= 1.05; // Stress increases needs
    else if (stressLevel === 'low') multiplier *= 0.95;

    // Adjust based on sleep
    const sleep = parseInt(sleepHours);
    if (sleep < 7) multiplier *= 0.95; // Poor sleep affects metabolism
    else if (sleep > 9) multiplier *= 0.98; // Excessive sleep can indicate issues

    return Math.min(multiplier, 2.0); // Cap at 2.0
  }

  private getFatPercentage(physiqueGoal: string, weight: number): number {
    // Adjust fat percentage based on goal
    switch(physiqueGoal) {
      case 'warrior': return 0.25; // 25% of calories from fat (cuts)
      case 'greek_god': return 0.28; // 28% of calories from fat (moderate)
      case 'superhero': return 0.30; // 30% of calories from fat (bulk)
      default: return 0.28;
    }
  }

  private getSleepRecommendation(sleepHours: string): string {
    const hours = parseInt(sleepHours);
    if (hours < 7) {
      return "Increase sleep to 7-9 hours per night. Poor sleep impacts recovery and hormone levels.";
    } else if (hours > 9) {
      return "Consider optimizing your sleep schedule. 7-9 hours is optimal for most adults.";
    } else {
      return "Great! 7-9 hours of sleep supports optimal recovery and performance.";
    }
  }

  private getStressManagementRecommendation(stressLevel: string): string {
    switch(stressLevel) {
      case 'high':
        return "High stress impacts hormones and recovery. Consider meditation, deep breathing, or yoga.";
      case 'moderate':
        return "Moderate stress is manageable, but consider stress-reduction techniques like progressive muscle relaxation.";
      default:
        return "Low stress is excellent for recovery and performance.";
    }
  }

  private getActivitySuggestions(healthConditions: string[], injuries: string[]): string[] {
    const suggestions: string[] = [];
    
    if (healthConditions.includes('Heart Issues')) {
      suggestions.push("Consult physician before starting high-intensity exercise");
    }
    
    if (injuries.includes('Knee')) {
      suggestions.push("Avoid high-impact exercises, focus on controlled movements");
    }
    
    if (injuries.includes('Back')) {
      suggestions.push("Emphasize core strengthening, avoid heavy spinal loading");
    }
    
    if (suggestions.length === 0) {
      suggestions.push("No specific limitations. Safe to perform all recommended exercises.");
    }
    
    return suggestions;
  }

  private generateModifications(healthConditions: string[], injuries: string[], equipment: string[]): string[] {
    const modifications: string[] = [];

    // Health condition modifications
    if (healthConditions.includes('Diabetes')) {
      modifications.push("Monitor blood sugar levels before and after exercise");
    }
    
    if (healthConditions.includes('Hypertension')) {
      modifications.push("Avoid breath-holding during lifts, monitor blood pressure");
    }
    
    // Injury modifications
    if (injuries.includes('Shoulder')) {
      modifications.push("Avoid overhead pressing initially, focus on external rotation work");
    }
    
    if (injuries.includes('Knee')) {
      modifications.push("Focus on quad and hamstring balance, controlled eccentric movements");
    }
    
    // Equipment limitations
    if (!equipment.includes('Barbell') && equipment.includes('Dumbbells')) {
      modifications.push("Adjust exercises to use dumbbells instead of barbells where applicable");
    }
    
    if (!equipment.includes('Gym Access')) {
      modifications.push("Focus on home/limited equipment workouts using bodyweight and dumbbells");
    }
    
    return modifications;
  }

  private getWorkoutNotes(physiqueGoal: string, experience: string): string {
    let notes = '';

    // Goal-specific notes
    switch(physiqueGoal) {
      case 'warrior':
        notes += "Focus on strength with 3-5 reps for main lifts. Use RPT for maximum muscle activation.";
        break;
      case 'greek_god':
        notes += "Balance strength and hypertrophy with 5-8 reps. Mix compound and isolation work.";
        break;
      case 'superhero':
        notes += "Focus on hypertrophy with 6-10 reps. Progressive overload is key for size gains.";
        break;
    }

    // Experience-specific notes
    if (experience === 'beginner') {
      notes += "Start with basic movements, focus on form over weight.";
    } else if (experience === 'advanced') {
      notes += "Can incorporate advanced techniques like drop sets, rest-pause, and periodization.";
    }

    return notes;
  }

  async getPersonalizedWorkoutPlan(userProfile: UserProfile, weekNumber: number): Promise<any> {
    // This would typically connect to an AI model or API
    // For now, we'll generate a plan based on the user profile
    
    return {
      week: weekNumber,
      focus: `Week ${weekNumber} - ${this.getWeekFocus(userProfile.physique_goal, weekNumber)}`,
      workouts: this.generateWorkouts(userProfile, weekNumber),
      nutrition: this.getNutritionGuide(userProfile),
      recovery: this.getRecoveryTips(userProfile)
    };
  }

  private getWeekFocus(physiqueGoal: string, week: number): string {
    switch(physiqueGoal) {
      case 'warrior': 
        if (week <= 4) return "Foundation Strength";
        else if (week <= 8) return "Strength Building";
        else return "Peak Performance";
      case 'greek_god': 
        if (week <= 4) return "Balanced Development";
        else if (week <= 8) return "Muscle Building";
        else return "Definition Focus";
      case 'superhero': 
        if (week <= 4) return "Hypertrophy Foundation";
        else if (week <= 8) return "Mass Building";
        else return "Size Maximization";
      default: 
        return "General Fitness";
    }
  }

  private generateWorkouts(userProfile: UserProfile, week: number): any[] {
    const workouts = [];
    const days = Object.keys(userProfile.workout_schedule).length > 0 
      ? Object.keys(userProfile.workout_schedule) 
      : ['mon', 'wed', 'fri'];
    
    for (let i = 0; i < days.length; i++) {
      const day = days[i];
      workouts.push({
        day: day,
        type: this.getWorkoutType(userProfile.physique_goal, day, i),
        exercises: this.getExerciseList(userProfile.physique_goal, userProfile.equipment_access),
        sets: 3,
        reps: this.getRepRange(userProfile.physique_goal),
        rest: this.getRestTime(userProfile.physique_goal)
      });
    }
    
    return workouts;
  }

  private getWorkoutType(physiqueGoal: string, day: string, index: number): string {
    if (physiqueGoal === 'warrior') {
      return 'Strength Focus';
    } else if (physiqueGoal === 'greek_god') {
      if (index % 2 === 0) return 'Push Focus';
      else return 'Pull Focus';
    } else { // superhero
      return 'Hypertrophy Focus';
    }
  }

  private getExerciseList(physiqueGoal: string, equipment: string[]): any[] {
    // This would typically come from a database of exercises
    const exercises = [];
    
    if (equipment.includes('Barbell')) {
      exercises.push({
        name: 'Barbell Bench Press',
        sets: 3,
        reps: this.getRepRange(physiqueGoal),
        rest: '3-4 min'
      });
    }
    
    if (equipment.includes('Dumbbells')) {
      exercises.push({
        name: 'Dumbbell Rows',
        sets: 3,
        reps: this.getRepRange(physiqueGoal),
        rest: '2-3 min'
      });
    }
    
    // Add more exercises based on equipment and goal
    
    return exercises;
  }

  private getRepRange(physiqueGoal: string): string {
    switch(physiqueGoal) {
      case 'warrior': return '3-5';
      case 'greek_god': return '5-8';
      case 'superhero': return '8-12';
      default: return '6-10';
    }
  }

  private getRestTime(physiqueGoal: string): string {
    switch(physiqueGoal) {
      case 'warrior': return '3-4 min';
      case 'greek_god': return '2-3 min';
      case 'superhero': return '1-2 min';
      default: return '2-3 min';
    }
  }

  private getNutritionGuide(userProfile: UserProfile): any {
    return {
      calories: Math.round(userProfile.current_weight * (userProfile.physique_goal === 'superhero' ? 35 : 30)),
      protein: Math.round(userProfile.current_weight * 2.2),
      carbs: userProfile.physique_goal === 'superhero' 
        ? Math.round(userProfile.current_weight * 3) 
        : Math.round(userProfile.current_weight * 2),
      fats: Math.round(userProfile.current_weight * 1)
    };
  }

  private getRecoveryTips(userProfile: UserProfile): string[] {
    const tips = [
      `Aim for ${userProfile.sleep_hours} hours of quality sleep`,
      'Stay hydrated (30-35ml per kg of body weight)',
      'Include 1-2 rest days per week'
    ];
    
    if (userProfile.stress_level === 'high') {
      tips.push('Practice stress management techniques');
    }
    
    return tips;
  }
}

export const aiHealthExpert = AIHealthExpert.getInstance();