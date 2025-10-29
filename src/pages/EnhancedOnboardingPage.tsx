import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { BoltIcon, ArrowRightIcon, ArrowLeftIcon, CheckIcon, HeartIcon, FireIcon, ScaleIcon } from '@heroicons/react/24/solid';

const enhancedSteps = [
  'Welcome',
  'Goal & Physique',
  'Body Metrics',
  'Activity & Lifestyle',
  'Health & Fitness',
  'Nutrition Profile',
  'Training Preferences',
  'Review & Start'
];

export default function EnhancedOnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    physiqueGoal: '',
    currentWeight: '',
    goalWeight: '',
    heightCm: '',
    age: '',
    gender: '',
    activityLevel: '3', // 2 or 3 days per week
    workoutExperience: 'intermediate', // beginner, intermediate, advanced
    fitnessGoals: [] as string[], // strength, hypertrophy, endurance, etc
    dietaryPrefs: [] as string[], // vegan, vegetarian, keto, etc
    mealFrequency: '3', // 3 meals per day
    currentDiet: 'normal', // normal, keto, intermittent fasting, etc
    fastingSchedule: { start: '20:00', end: '12:00' },
    workoutSchedule: { days: ['mon', 'wed', 'fri'] }, // preferred days
    trainingExperience: 'intermediate', // beginner, intermediate, advanced
    equipmentAccess: [] as string[], // barbell, dumbbells, etc
    timePerWorkout: '45', // minutes
    stressLevel: 'moderate', // low, moderate, high
    sleepHours: '7', // hours per night
    healthConditions: [] as string[], // diabetes, heart issues, etc
    injuries: [] as string[], // knee, back, etc
    preferredExercises: [] as string[], // exercises to include
    excludedExercises: [] as string[], // exercises to avoid
  });
  
  const { user } = useAuth();
  const navigate = useNavigate();

  function nextStep() {
    if (currentStep < enhancedSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  }

  function prevStep() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  }

  async function handleComplete() {
    try {
      const { error } = await supabase
        .from('user_profiles')
        .upsert({
          user_id: user?.id,
          full_name: formData.fullName,
          email: user?.email,
          current_weight: parseFloat(formData.currentWeight),
          goal_weight: parseFloat(formData.goalWeight),
          height_cm: parseInt(formData.heightCm),
          age: parseInt(formData.age),
          gender: formData.gender,
          physique_goal: formData.physiqueGoal,
          activity_level: parseInt(formData.activityLevel),
          workout_frequency: parseInt(formData.activityLevel),
          workout_experience: formData.workoutExperience,
          fitness_goals: formData.fitnessGoals,
          dietary_preferences: formData.dietaryPrefs,
          meal_frequency: parseInt(formData.mealFrequency),
          current_diet: formData.currentDiet,
          fast_start_time: formData.fastingSchedule.start,
          fast_end_time: formData.fastingSchedule.end,
          workout_schedule: formData.workoutSchedule,
          training_experience: formData.trainingExperience,
          equipment_access: formData.equipmentAccess,
          time_per_workout: parseInt(formData.timePerWorkout),
          stress_level: formData.stressLevel,
          sleep_hours: parseInt(formData.sleepHours),
          health_conditions: formData.healthConditions,
          injuries: formData.injuries,
          preferred_exercises: formData.preferredExercises,
          excluded_exercises: formData.excludedExercises,
          eating_window_hours: 8,
          daily_calorie_target: calculateCalories(),
          daily_protein_target: calculateProtein(),
          onboarding_completed: true,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
      navigate('/dashboard');
    } catch (err: any) {
      console.error('Error saving profile:', err);
      alert('Failed to save profile. Please try again.');
    }
  }

  function calculateCalories() {
    const weight = parseFloat(formData.currentWeight) || 70;
    const height = parseInt(formData.heightCm) || 175;
    const age = parseInt(formData.age) || 30;
    const bmr = formData.gender === 'male'
      ? 10 * weight + 6.25 * height - 5 * age + 5
      : 10 * weight + 6.25 * height - 5 * age - 161;
    
    // Adjust for physique goal
    let goalMultiplier = 1.0;
    switch(formData.physiqueGoal) {
      case 'warrior':
        goalMultiplier = 0.82; // Cutting phase
        break;
      case 'greek_god':
        goalMultiplier = 0.87; // Moderate cutting
        break;
      case 'superhero':
        goalMultiplier = 1.05; // Bulking phase
        break;
      default:
        goalMultiplier = 0.95; // Maintenance
    }
    
    const activityMultiplier = 1.375; // Moderately active
    return Math.round(bmr * activityMultiplier * goalMultiplier);
  }

  function calculateProtein() {
    const weight = parseFloat(formData.currentWeight) || 70;
    // Use Kinobody methodology: 0.8-1g per lb of bodyweight for cutting, 1-1.2g for bulking
    const proteinFactor = formData.physiqueGoal === 'superhero' ? 2.2 : 2.0;
    return Math.round(weight * proteinFactor);
  }

  // Calculate progress for the progress bar
  const progress = ((currentStep + 1) / enhancedSteps.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 to-slate-900 py-8 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-xs font-medium text-neutral-400">Step {currentStep + 1} of {enhancedSteps.length}</span>
            <span className="text-xs font-medium text-neutral-400">{Math.round(progress)}%</span>
          </div>
          <div className="w-full bg-neutral-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-emerald-500 to-teal-500 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-6 sm:p-8">
          {/* Step-specific content */}
          {currentStep === 0 && (
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <BoltIcon className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-white mb-3">Welcome to FitSimple</h1>
              <p className="text-neutral-400 mb-8">
                Let's create your personalized plan in less than 5 minutes
              </p>
              <div className="mb-8">
                <label className="block text-sm font-medium text-neutral-300 mb-2">Your full name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Enter your full name"
                  className="w-full h-12 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                />
              </div>
              <button 
                onClick={nextStep} 
                className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
                disabled={!formData.fullName}
              >
                Get Started <ArrowRightIcon className="w-5 h-5" />
              </button>
            </div>
          )}

          {currentStep === 1 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Choose Your Goal</h2>
              <p className="text-neutral-400 mb-6">Select your target physique based on Kinobody methodology</p>
              
              <div className="space-y-4 mb-8">
                {[
                  { 
                    value: 'warrior', 
                    label: 'Warrior Physique', 
                    desc: 'Lean & defined (6-8% BF) - Focus on strength and leanness',
                    icon: <ScaleIcon className="w-5 h-5" />
                  },
                  { 
                    value: 'greek_god', 
                    label: 'Greek God Physique', 
                    desc: 'Muscular with definition (8-10% BF) - Balanced approach',
                    icon: <FireIcon className="w-5 h-5" />
                  },
                  { 
                    value: 'superhero', 
                    label: 'Superhero Physique', 
                    desc: 'Maximum muscle development - Focus on size & strength',
                    icon: <HeartIcon className="w-5 h-5" />
                  },
                ].map((goal) => (
                  <button
                    key={goal.value}
                    onClick={() => setFormData({ ...formData, physiqueGoal: goal.value })}
                    className={`w-full p-4 rounded-xl border text-left transition-all ${
                      formData.physiqueGoal === goal.value
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : 'border-white/20 bg-white/5 hover:bg-white/10'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mr-3">
                          {goal.icon}
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">{goal.label}</h3>
                          <p className="text-xs text-neutral-400">{goal.desc}</p>
                        </div>
                      </div>
                      {formData.physiqueGoal === goal.value && (
                        <CheckIcon className="w-6 h-6 text-emerald-400" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={prevStep} 
                  className="flex-1 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep} 
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors"
                  disabled={!formData.physiqueGoal}
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Body Metrics</h2>
              <p className="text-neutral-400 mb-6">Tell us about your current physique</p>
              
              <div className="space-y-5 mb-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Current Weight (kg)</label>
                    <input 
                      type="number" 
                      value={formData.currentWeight} 
                      onChange={(e) => setFormData({ ...formData, currentWeight: e.target.value })} 
                      className="w-full h-12 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="e.g. 75"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Goal Weight (kg)</label>
                    <input 
                      type="number" 
                      value={formData.goalWeight} 
                      onChange={(e) => setFormData({ ...formData, goalWeight: e.target.value })} 
                      className="w-full h-12 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="e.g. 70"
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Height (cm)</label>
                    <input 
                      type="number" 
                      value={formData.heightCm} 
                      onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })} 
                      className="w-full h-12 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="e.g. 180"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-300 mb-2">Age</label>
                    <input 
                      type="number" 
                      value={formData.age} 
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })} 
                      className="w-full h-12 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500" 
                      placeholder="e.g. 28"
                    />
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Gender</label>
                  <div className="flex gap-3">
                    {['male', 'female'].map((g) => (
                      <button 
                        key={g}
                        onClick={() => setFormData({ ...formData, gender: g })}
                        className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
                          formData.gender === g 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {g.charAt(0).toUpperCase() + g.slice(1)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={prevStep} 
                  className="flex-1 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep} 
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {/* Add more steps as needed for the enhanced onboarding */}
          {/* For now, let's implement a few more key steps */}
          
          {currentStep === 3 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Activity & Lifestyle</h2>
              <p className="text-neutral-400 mb-6">How active are you in daily life?</p>
              
              <div className="space-y-5 mb-8">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Workout Experience</label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { value: 'beginner', label: 'Beginner' },
                      { value: 'intermediate', label: 'Intermediate' },
                      { value: 'advanced', label: 'Advanced' }
                    ].map((level) => (
                      <button
                        key={level.value}
                        onClick={() => setFormData({ ...formData, workoutExperience: level.value })}
                        className={`py-3 rounded-xl font-medium transition-colors ${
                          formData.workoutExperience === level.value 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Training Days Per Week</label>
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { value: '2', label: '2 days/week', desc: 'Maintenance' },
                      { value: '3', label: '3 days/week', desc: 'Recommended' },
                    ].map((option) => (
                      <button
                        key={option.value}
                        onClick={() => setFormData({ ...formData, activityLevel: option.value })}
                        className={`p-4 rounded-xl border transition-colors ${
                          formData.activityLevel === option.value 
                            ? 'border-emerald-500 bg-emerald-500/10' 
                            : 'border-white/20 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <h3 className="font-medium text-white">{option.label}</h3>
                        <p className="text-xs text-neutral-400">{option.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Average Sleep Hours</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[6, 7, 8].map((hours) => (
                      <button
                        key={hours}
                        onClick={() => setFormData({ ...formData, sleepHours: hours.toString() })}
                        className={`py-3 rounded-xl font-medium transition-colors ${
                          formData.sleepHours === hours.toString() 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {hours} hrs
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={prevStep} 
                  className="flex-1 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep} 
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {currentStep === 4 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Health & Fitness</h2>
              <p className="text-neutral-400 mb-6">Understanding your health profile helps us customize safely</p>
              
              <div className="space-y-5 mb-8">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Stress Level</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: 'low', label: 'Low' },
                      { value: 'moderate', label: 'Moderate' },
                      { value: 'high', label: 'High' }
                    ].map((level) => (
                      <button
                        key={level.value}
                        onClick={() => setFormData({ ...formData, stressLevel: level.value })}
                        className={`py-3 rounded-xl font-medium transition-colors ${
                          formData.stressLevel === level.value 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {level.label}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-3">Health Conditions (if any)</label>
                  <div className="flex flex-wrap gap-2">
                    {['Diabetes', 'Heart Issues', 'Hypertension', 'None'].map((condition) => (
                      <button
                        key={condition}
                        onClick={() => {
                          const newConditions = formData.healthConditions.includes(condition)
                            ? formData.healthConditions.filter(c => c !== condition)
                            : [...formData.healthConditions, condition];
                          setFormData({ ...formData, healthConditions: newConditions });
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          formData.healthConditions.includes(condition)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {condition}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-3">Current Injuries (if any)</label>
                  <div className="flex flex-wrap gap-2">
                    {['Knee', 'Back', 'Shoulder', 'None'].map((injury) => (
                      <button
                        key={injury}
                        onClick={() => {
                          const newInjuries = formData.injuries.includes(injury)
                            ? formData.injuries.filter(i => i !== injury)
                            : [...formData.injuries, injury];
                          setFormData({ ...formData, injuries: newInjuries });
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          formData.injuries.includes(injury)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {injury}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={prevStep} 
                  className="flex-1 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep} 
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {currentStep === 5 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Nutrition Profile</h2>
              <p className="text-neutral-400 mb-6">Let's set up your nutrition strategy</p>
              
              <div className="space-y-5 mb-8">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Dietary Preferences</label>
                  <div className="flex flex-wrap gap-2">
                    {['None', 'Vegetarian', 'Vegan', 'Keto', 'Paleo', 'Gluten-Free'].map((pref) => (
                      <button
                        key={pref}
                        onClick={() => {
                          const newPrefs = formData.dietaryPrefs.includes(pref)
                            ? formData.dietaryPrefs.filter(p => p !== pref)
                            : [...formData.dietaryPrefs, pref];
                          setFormData({ ...formData, dietaryPrefs: newPrefs });
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          formData.dietaryPrefs.includes(pref)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {pref}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Typical Meals Per Day</label>
                  <div className="grid grid-cols-3 gap-3">
                    {[2, 3, 4].map((meals) => (
                      <button
                        key={meals}
                        onClick={() => setFormData({ ...formData, mealFrequency: meals.toString() })}
                        className={`py-3 rounded-xl font-medium transition-colors ${
                          formData.mealFrequency === meals.toString() 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {meals} meals
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Current Eating Pattern</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { value: 'normal', label: 'Regular meals', desc: '3 meals daily' },
                      { value: 'intermittent', label: 'Intermittent fasting', desc: '14-16h windows' },
                      { value: 'flexible', label: 'Flexible', desc: 'As needed' },
                    ].map((pattern) => (
                      <button
                        key={pattern.value}
                        onClick={() => setFormData({ ...formData, currentDiet: pattern.value })}
                        className={`p-4 rounded-xl border transition-colors ${
                          formData.currentDiet === pattern.value 
                            ? 'border-emerald-500 bg-emerald-500/10' 
                            : 'border-white/20 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <h3 className="font-medium text-white">{pattern.label}</h3>
                        <p className="text-xs text-neutral-400">{pattern.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={prevStep} 
                  className="flex-1 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep} 
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {currentStep === 6 && (
            <div>
              <h2 className="text-xl font-bold text-white mb-2">Training Preferences</h2>
              <p className="text-neutral-400 mb-6">How do you prefer to train?</p>
              
              <div className="space-y-5 mb-8">
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Equipment Access</label>
                  <div className="flex flex-wrap gap-2">
                    {['Barbell', 'Dumbbells', 'Cable Machine', 'Pull-up Bar', 'Gym Access', 'Home Only'].map((equip) => (
                      <button
                        key={equip}
                        onClick={() => {
                          const newEquip = formData.equipmentAccess.includes(equip)
                            ? formData.equipmentAccess.filter(e => e !== equip)
                            : [...formData.equipmentAccess, equip];
                          setFormData({ ...formData, equipmentAccess: newEquip });
                        }}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                          formData.equipmentAccess.includes(equip)
                            ? 'bg-emerald-600 text-white'
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {equip}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Preferred Workout Duration</label>
                  <div className="grid grid-cols-3 gap-3">
                    {([30, 45, 60] as const).map((mins) => (
                      <button
                        key={mins}
                        onClick={() => setFormData({ ...formData, timePerWorkout: mins.toString() })}
                        className={`py-3 rounded-xl font-medium transition-colors ${
                          formData.timePerWorkout === mins.toString() 
                            ? 'bg-emerald-600 text-white' 
                            : 'bg-white/5 text-neutral-300 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        {mins} min
                      </button>
                    ))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-neutral-300 mb-2">Preferred Training Style</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { value: 'strength', label: 'Strength Focus', desc: 'Heavy weights, low reps' },
                      { value: 'hypertrophy', label: 'Muscle Building', desc: 'Moderate weights, higher reps' },
                      { value: 'endurance', label: 'Endurance', desc: 'Higher reps, lighter weights' },
                      { value: 'balanced', label: 'Balanced', desc: 'Mix of everything' },
                    ].map((style) => (
                      <button
                        key={style.value}
                        onClick={() => {
                          const newGoals = formData.fitnessGoals.includes(style.value)
                            ? formData.fitnessGoals.filter(g => g !== style.value)
                            : [...formData.fitnessGoals, style.value];
                          setFormData({ ...formData, fitnessGoals: newGoals });
                        }}
                        className={`p-4 rounded-xl border transition-colors ${
                          formData.fitnessGoals.includes(style.value) 
                            ? 'border-emerald-500 bg-emerald-500/10' 
                            : 'border-white/20 bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <h3 className="font-medium text-white">{style.label}</h3>
                        <p className="text-xs text-neutral-400">{style.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <div className="flex gap-3">
                <button 
                  onClick={prevStep} 
                  className="flex-1 py-3 border border-white/20 text-white font-medium rounded-xl hover:bg-white/10 transition-colors"
                >
                  Back
                </button>
                <button 
                  onClick={nextStep} 
                  className="flex-1 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-xl transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}

          {currentStep === 7 && (
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <CheckIcon className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">Your Plan is Ready</h2>
              <p className="text-neutral-400 mb-8">
                Based on your inputs, here's your personalized Kinobody plan
              </p>
              
              <div className="bg-white/10 rounded-2xl p-6 mb-8 text-left">
                <div className="space-y-4">
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-neutral-400">Target Physique</span>
                    <span className="font-medium text-white capitalize">{formData.physiqueGoal.replace('_', ' ')}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-neutral-400">Daily Calories</span>
                    <span className="font-medium text-white">{calculateCalories()} kcal</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-neutral-400">Daily Protein</span>
                    <span className="font-medium text-white">{calculateProtein()}g</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-neutral-400">Workouts</span>
                    <span className="font-medium text-white">{formData.activityLevel}x per week</span>
                  </div>
                  <div className="flex justify-between border-b border-white/10 pb-2">
                    <span className="text-neutral-400">Fasting Window</span>
                    <span className="font-medium text-white">{formData.fastingSchedule.end} - {formData.fastingSchedule.start}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Training Style</span>
                    <span className="font-medium text-white capitalize">{formData.fitnessGoals.join(', ') || 'Balanced'}</span>
                  </div>
                </div>
              </div>
              
              <button 
                onClick={handleComplete} 
                className="w-full py-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all shadow-lg"
              >
                Start My Journey
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}