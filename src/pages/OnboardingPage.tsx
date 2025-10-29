import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { ChevronRight, Check, BoltIcon } from 'lucide-react';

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
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-slate-900 to-emerald-950 px-4 sm:px-6 py-8">
      <div className="max-w-md mx-auto">
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {steps.map((step, index) => (
              <div
                key={step}
                className={`h-1.5 flex-1 mx-0.5 rounded-full transition-colors ${
                  index <= currentStep ? 'bg-gradient-to-r from-emerald-500 to-teal-500' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-neutral-400 text-center">
            Step {currentStep + 1} of {steps.length}
          </p>
        </div>

        {currentStep === 0 && (
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl mb-6 shadow-lg shadow-emerald-500/20">
              <BoltIcon className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-neutral-300 bg-clip-text text-transparent mb-4">Welcome to FitSimple</h1>
            <p className="text-lg text-neutral-400 mb-8">
              Let's create your personalized plan in less than 2 minutes
            </p>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              placeholder="Your full name"
              className="w-full h-14 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all mb-6"
            />
            <button 
              onClick={nextStep} 
              className="w-full h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-500/20"
            >
              Get Started <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {currentStep === 1 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Choose Your Goal</h2>
            <p className="text-lg text-neutral-400 mb-6">Select your target physique</p>
            <div className="space-y-4 mb-8">
              {[
                { value: 'warrior', label: 'Warrior', desc: 'Lean & defined (6-8% BF)' },
                { value: 'greek_god', label: 'Greek God', desc: 'Muscular with definition (8-10% BF)' },
                { value: 'superhero', label: 'Superhero', desc: 'Maximum muscle development' },
              ].map((goal) => (
                <button
                  key={goal.value}
                  onClick={() => setFormData({ ...formData, physiqueGoal: goal.value })}
                  className={`w-full p-6 rounded-xl border text-left transition-all ${
                    formData.physiqueGoal === goal.value
                      ? 'border-emerald-500 bg-emerald-500/10 shadow-md shadow-emerald-500/20'
                      : 'border-white/20 bg-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-white mb-1">{goal.label}</h3>
                      <p className="text-sm text-neutral-400">{goal.desc}</p>
                    </div>
                    {formData.physiqueGoal === goal.value && (
                      <Check className="w-6 h-6 text-emerald-400" />
                    )}
                  </div>
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <button 
                onClick={prevStep} 
                className="flex-1 h-14 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={nextStep} 
                className="flex-1 h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-500/20" 
                disabled={!formData.physiqueGoal}
              >
                Next
              </button>
            </div>
          </div>
        )}

        {currentStep === 2 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Body Metrics</h2>
            <div className="space-y-5 mb-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-neutral-300 mb-2">Current Weight (kg)</label>
                  <input 
                    type="number" 
                    value={formData.currentWeight} 
                    onChange={(e) => setFormData({ ...formData, currentWeight: e.target.value })} 
                    className="w-full h-14 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" 
                    placeholder="e.g. 75"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-300 mb-2">Goal Weight (kg)</label>
                  <input 
                    type="number" 
                    value={formData.goalWeight} 
                    onChange={(e) => setFormData({ ...formData, goalWeight: e.target.value })} 
                    className="w-full h-14 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" 
                    placeholder="e.g. 70"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-neutral-300 mb-2">Height (cm)</label>
                  <input 
                    type="number" 
                    value={formData.heightCm} 
                    onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })} 
                    className="w-full h-14 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" 
                    placeholder="e.g. 180"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-neutral-300 mb-2">Age</label>
                  <input 
                    type="number" 
                    value={formData.age} 
                    onChange={(e) => setFormData({ ...formData, age: e.target.value })} 
                    className="w-full h-14 px-4 bg-white/5 border border-white/20 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" 
                    placeholder="e.g. 28"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-neutral-300 mb-2">Gender</label>
                <div className="flex gap-4">
                  {['male', 'female'].map((g) => (
                    <button 
                      key={g} 
                      onClick={() => setFormData({ ...formData, gender: g })}
                      className={`flex-1 h-14 rounded-xl font-semibold transition-all ${
                        formData.gender === g 
                          ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-500/20' 
                          : 'bg-white/10 text-neutral-300 border border-white/20 hover:bg-white/20'
                      }`}
                    >
                      {g.charAt(0).toUpperCase() + g.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={prevStep} 
                className="flex-1 h-14 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={nextStep} 
                className="flex-1 h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-500/20"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Activity Level</h2>
            <p className="text-lg text-neutral-400 mb-6">How many days per week will you train?</p>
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
                  <h3 className="font-semibold text-white mb-1">{option.label}</h3>
                  <p className="text-sm text-neutral-400">{option.desc}</p>
                </button>
              ))}
            </div>
            <div className="flex gap-4">
              <button 
                onClick={prevStep} 
                className="flex-1 h-14 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={nextStep} 
                className="flex-1 h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-500/20"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {currentStep === 4 && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Fasting Schedule</h2>
            <p className="text-lg text-neutral-400 mb-6">Set your eating window (typically 14-18 hour fast)</p>
            <div className="space-y-5 mb-8">
              <div>
                <label className="block text-sm font-semibold text-neutral-300 mb-2">First Meal Time</label>
                <input 
                  type="time" 
                  value={formData.fastEndTime} 
                  onChange={(e) => setFormData({ ...formData, fastEndTime: e.target.value })} 
                  className="w-full h-14 px-4 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" 
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-neutral-300 mb-2">Last Meal Time</label>
                <input 
                  type="time" 
                  value={formData.fastStartTime} 
                  onChange={(e) => setFormData({ ...formData, fastStartTime: e.target.value })} 
                  className="w-full h-14 px-4 bg-white/5 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all" 
                />
              </div>
            </div>
            <div className="flex gap-4">
              <button 
                onClick={prevStep} 
                className="flex-1 h-14 border-2 border-white/20 text-white font-semibold rounded-xl hover:bg-white/10 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={nextStep} 
                className="flex-1 h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-500/20"
              >
                Next
              </button>
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-emerald-500/20">
              <Check className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-4">Your Plan is Ready</h2>
            <p className="text-lg text-neutral-400 mb-8">Based on your inputs, here's your personalized Kinobody plan</p>
            <div className="bg-white/10 rounded-2xl p-6 mb-8 border border-white/20">
              <div className="space-y-4 text-left">
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-400">Daily Calories</span>
                  <span className="font-semibold text-white">{calculateCalories()} kcal</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-400">Daily Protein</span>
                  <span className="font-semibold text-white">{calculateProtein()}g</span>
                </div>
                <div className="flex justify-between border-b border-white/10 pb-2">
                  <span className="text-neutral-400">Workouts</span>
                  <span className="font-semibold text-white">{formData.activityLevel}x per week</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-400">Fasting Window</span>
                  <span className="font-semibold text-white">{formData.fastEndTime} - {formData.fastStartTime}</span>
                </div>
              </div>
            </div>
            <button 
              onClick={handleComplete} 
              className="w-full h-14 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold rounded-xl transition-all shadow-lg shadow-emerald-500/20"
            >
              Start My Journey
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
