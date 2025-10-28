import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { ChevronRight, Check } from 'lucide-react';

const steps = [
  'Welcome',
  'Goal',
  'Body Metrics',
  'Activity',
  'Fasting',
  'Complete'
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    physiqueGoal: '',
    currentWeight: '',
    goalWeight: '',
    heightCm: '',
    age: '',
    gender: '',
    activityLevel: '3',
    fastStartTime: '20:00',
    fastEndTime: '12:00',
  });
  const { user } = useAuth();
  const navigate = useNavigate();

  function nextStep() {
    if (currentStep < steps.length - 1) {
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
          activity_level: formData.activityLevel,
          workout_frequency: parseInt(formData.activityLevel),
          fast_start_time: formData.fastStartTime,
          fast_end_time: formData.fastEndTime,
          eating_window_hours: 8,
          daily_calorie_target: calculateCalories(),
          daily_protein_target: calculateProtein(),
          onboarding_completed: true,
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
    const activityMultiplier = 1.375;
    const maintenance = bmr * activityMultiplier;
    return Math.round(formData.physiqueGoal === 'warrior' ? maintenance * 0.8 : maintenance);
  }

  function calculateProtein() {
    const weight = parseFloat(formData.currentWeight) || 70;
    return Math.round(weight * 2.2 * 0.8);
  }

  return (
    <div className="min-h-screen bg-neutral-50 px-6 py-8">
      <div className="max-w-md mx-auto">
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((step, index) => (
              <div
                key={step}
                className={`h-1 flex-1 mx-1 rounded-full transition-colors ${
                  index <= currentStep ? 'bg-primary-600' : 'bg-neutral-200'
                }`}
              />
            ))}
          </div>
          <p className="text-small text-neutral-500 text-center">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>

        {currentStep === 0 && (
          <div className="text-center">
            <h1 className="text-hero font-bold text-neutral-900 mb-4">Welcome to FitSimple</h1>
            <p className="text-body-large text-neutral-700 mb-8">
              Let's create your personalized plan in less than 2 minutes
            </p>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="Your full name"
              className="w-full h-14 px-4 border border-neutral-200 rounded-md mb-6"
            />
            <button onClick={nextStep} className="w-full h-14 bg-primary-600 text-white font-semibold rounded-md flex items-center justify-center gap-2">
              Get Started <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {currentStep === 1 && (
          <div>
            <h2 className="text-title font-bold text-neutral-900 mb-4">Choose Your Goal</h2>
            <p className="text-body text-neutral-700 mb-6">Select your target physique</p>
            <div className="space-y-4 mb-8">
              {[
                { value: 'warrior', label: 'Warrior', desc: 'Lean & defined (6-8% BF)' },
                { value: 'greek_god', label: 'Greek God', desc: 'Muscular with definition (8-10% BF)' },
                { value: 'superhero', label: 'Superhero', desc: 'Maximum muscle development' },
              ].map((goal) => (
                <button
                  key={goal.value}
                  onClick={() => setFormData({ ...formData, physiqueGoal: goal.value })}
                  className={`w-full p-6 rounded-lg border-2 text-left transition-all ${
                    formData.physiqueGoal === goal.value
                      ? 'border-primary-600 bg-primary-50'
                      : 'border-neutral-200 bg-white hover:border-neutral-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-neutral-900 mb-1">{goal.label}</h3>
                      <p className="text-small text-neutral-600">{goal.desc}</p>
                    </div>
                    {formData.physiqueGoal === goal.value && (
                      <Check className="w-6 h-6 text-primary-600" />
                    )}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <button onClick={prevStep} className="flex-1 h-14 border-2 border-neutral-200 rounded-md font-semibold">Back</button>
              <button onClick={nextStep} className="flex-1 h-14 bg-primary-600 text-white font-semibold rounded-md" disabled={!formData.physiqueGoal}>Next</button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-title font-bold text-neutral-900 mb-4">Body Metrics</h2>
            <div className="space-y-4 mb-8">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-small font-semibold text-neutral-700 mb-2">Current Weight (kg)</label>
                  <input type="number" value={formData.currentWeight} onChange={(e) => setFormData({ ...formData, currentWeight: e.target.value })} className="w-full h-14 px-4 border border-neutral-200 rounded-md" />
                </div>
                <div>
                  <label className="block text-small font-semibold text-neutral-700 mb-2">Goal Weight (kg)</label>
                  <input type="number" value={formData.goalWeight} onChange={(e) => setFormData({ ...formData, goalWeight: e.target.value })} className="w-full h-14 px-4 border border-neutral-200 rounded-md" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-small font-semibold text-neutral-700 mb-2">Height (cm)</label>
                  <input type="number" value={formData.heightCm} onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })} className="w-full h-14 px-4 border border-neutral-200 rounded-md" />
                </div>
                <div>
                  <label className="block text-small font-semibold text-neutral-700 mb-2">Age</label>
                  <input type="number" value={formData.age} onChange={(e) => setFormData({ ...formData, age: e.target.value })} className="w-full h-14 px-4 border border-neutral-200 rounded-md" />
                </div>
              </div>
              <div>
                <label className="block text-small font-semibold text-neutral-700 mb-2">Gender</label>
                <div className="flex gap-4">
                  {['male', 'female'].map((g) => (
                    <button key={g} onClick={() => setFormData({ ...formData, gender: g })} className={`flex-1 h-14 rounded-md font-semibold ${formData.gender === g ? 'bg-primary-600 text-white' : 'bg-neutral-100 text-neutral-700'}`}>
                      {g.charAt(0).toUpperCase() + g.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={prevStep} className="flex-1 h-14 border-2 border-neutral-200 rounded-md font-semibold">Back</button>
              <button onClick={nextStep} className="flex-1 h-14 bg-primary-600 text-white font-semibold rounded-md">Next</button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h2 className="text-title font-bold text-neutral-900 mb-4">Activity Level</h2>
            <p className="text-body text-neutral-700 mb-6">How many days per week will you train?</p>
            <div className="space-y-4 mb-8">
              {[
                { value: '2', label: '2 days/week', desc: 'Maintenance protocol' },
                { value: '3', label: '3 days/week', desc: 'Recommended for progress' },
              ].map((option) => (
                <button
                  key={option.value}
                  onClick={() => setFormData({ ...formData, activityLevel: option.value })}
                  className={`w-full p-6 rounded-lg border-2 text-left ${
                    formData.activityLevel === option.value ? 'border-primary-600 bg-primary-50' : 'border-neutral-200 bg-white'
                  }`}
                >
                  <h3 className="font-semibold text-neutral-900 mb-1">{option.label}</h3>
                  <p className="text-small text-neutral-600">{option.desc}</p>
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <button onClick={prevStep} className="flex-1 h-14 border-2 border-neutral-200 rounded-md font-semibold">Back</button>
              <button onClick={nextStep} className="flex-1 h-14 bg-primary-600 text-white font-semibold rounded-md">Next</button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <h2 className="text-title font-bold text-neutral-900 mb-4">Fasting Schedule</h2>
            <p className="text-body text-neutral-700 mb-6">Set your eating window (typically 14-18 hour fast)</p>
            <div className="space-y-4 mb-8">
              <div>
                <label className="block text-small font-semibold text-neutral-700 mb-2">First Meal Time</label>
                <input type="time" value={formData.fastEndTime} onChange={(e) => setFormData({ ...formData, fastEndTime: e.target.value })} className="w-full h-14 px-4 border border-neutral-200 rounded-md" />
              </div>
              <div>
                <label className="block text-small font-semibold text-neutral-700 mb-2">Last Meal Time</label>
                <input type="time" value={formData.fastStartTime} onChange={(e) => setFormData({ ...formData, fastStartTime: e.target.value })} className="w-full h-14 px-4 border border-neutral-200 rounded-md" />
              </div>
            </div>
            <div className="flex gap-4">
              <button onClick={prevStep} className="flex-1 h-14 border-2 border-neutral-200 rounded-md font-semibold">Back</button>
              <button onClick={nextStep} className="flex-1 h-14 bg-primary-600 text-white font-semibold rounded-md">Next</button>
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="text-center">
            <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-primary-600" />
            </div>
            <h2 className="text-title font-bold text-neutral-900 mb-4">Your Plan is Ready</h2>
            <div className="bg-white rounded-lg p-6 mb-8">
              <div className="space-y-4 text-left">
                <div className="flex justify-between">
                  <span className="text-neutral-700">Daily Calories</span>
                  <span className="font-semibold text-neutral-900">{calculateCalories()} kcal</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-700">Daily Protein</span>
                  <span className="font-semibold text-neutral-900">{calculateProtein()}g</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-700">Workouts</span>
                  <span className="font-semibold text-neutral-900">{formData.activityLevel}x per week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-700">Fasting Window</span>
                  <span className="font-semibold text-neutral-900">{formData.fastEndTime} - {formData.fastStartTime}</span>
                </div>
              </div>
            </div>
            <button onClick={handleComplete} className="w-full h-14 bg-primary-600 text-white font-semibold rounded-md">Start My Journey</button>
          </div>
        )}
      </div>
    </div>
  );
}
