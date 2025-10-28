import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Plus, Clock } from 'lucide-react';

export default function NutritionPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [todayLog, setTodayLog] = useState<any>(null);
  const [meals, setMeals] = useState<any[]>([]);
  const [showMealModal, setShowMealModal] = useState(false);

  useEffect(() => {
    loadNutritionData();
  }, [user]);

  async function loadNutritionData() {
    const { data: profileData } = await supabase
      .from('user_profiles')
      .select('*')
      .eq('user_id', user?.id)
      .maybeSingle();

    setProfile(profileData);

    const today = new Date().toISOString().split('T')[0];
    const { data: logData } = await supabase
      .from('nutrition_logs')
      .select('*')
      .eq('user_id', user?.id)
      .eq('log_date', today)
      .maybeSingle();

    if (logData) {
      setTodayLog(logData);
      const { data: mealsData } = await supabase
        .from('meals')
        .select('*')
        .eq('nutrition_log_id', logData.id);
      
      setMeals(mealsData || []);
    }
  }

  const caloriesConsumed = todayLog?.calories_consumed || 0;
  const proteinConsumed = todayLog?.protein_grams || 0;
  const calorieTarget = profile?.daily_calorie_target || 2000;
  const proteinTarget = profile?.daily_protein_target || 150;

  const caloriePercent = Math.min((caloriesConsumed / calorieTarget) * 100, 100);
  const proteinPercent = Math.min((proteinConsumed / proteinTarget) * 100, 100);

  function calculateFastingWindow() {
    if (!profile?.fast_start_time || !profile?.fast_end_time) return null;
    
    const [startH, startM] = profile.fast_start_time.split(':');
    const [endH, endM] = profile.fast_end_time.split(':');
    
    return {
      start: `${startH}:${startM}`,
      end: `${endH}:${endM}`,
    };
  }

  const fastingWindow = calculateFastingWindow();

  return (
    <div className="px-6 py-8">
      <h1 className="text-title font-bold text-neutral-900 mb-6">Nutrition Tracking</h1>

      {fastingWindow && (
        <div className="bg-gradient-to-r from-secondary-50 to-primary-50 rounded-lg p-6 mb-6">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-5 h-5 text-primary-600" />
            <h3 className="font-semibold text-neutral-900">Eating Window</h3>
          </div>
          <div className="flex items-center justify-center gap-4">
            <div className="text-center">
              <p className="text-subtitle font-bold text-neutral-900">{fastingWindow.end}</p>
              <p className="text-caption text-neutral-600">First meal</p>
            </div>
            <div className="w-12 h-0.5 bg-neutral-300"></div>
            <div className="text-center">
              <p className="text-subtitle font-bold text-neutral-900">{fastingWindow.start}</p>
              <p className="text-caption text-neutral-600">Last meal</p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-card">
          <h3 className="text-small text-neutral-700 mb-3">Calories</h3>
          <div className="relative w-32 h-32 mx-auto mb-3">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#E5E5E5"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#22C55E"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - caloriePercent / 100)}`}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-subtitle font-bold text-neutral-900">{caloriesConsumed}</p>
              <p className="text-caption text-neutral-600">of {calorieTarget}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-card">
          <h3 className="text-small text-neutral-700 mb-3">Protein</h3>
          <div className="relative w-32 h-32 mx-auto mb-3">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#E5E5E5"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="64"
                cy="64"
                r="56"
                stroke="#3B82F6"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 56}`}
                strokeDashoffset={`${2 * Math.PI * 56 * (1 - proteinPercent / 100)}`}
                className="transition-all duration-500"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-subtitle font-bold text-neutral-900">{proteinConsumed}g</p>
              <p className="text-caption text-neutral-600">of {proteinTarget}g</p>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-neutral-900">Today's Meals</h3>
          <button
            onClick={() => setShowMealModal(true)}
            className="flex items-center gap-2 text-primary-600 font-medium"
          >
            <Plus className="w-5 h-5" />
            Add Meal
          </button>
        </div>

        {meals.length === 0 ? (
          <p className="text-body text-neutral-500 text-center py-8">
            No meals logged yet. Tap 'Add Meal' to start tracking.
          </p>
        ) : (
          <div className="space-y-4">
            {meals.map((meal) => (
              <div key={meal.id} className="border-b border-neutral-100 pb-4 last:border-0">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium text-neutral-900">{meal.meal_name}</h4>
                  <span className="text-small text-neutral-600">
                    {new Date(meal.meal_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <div className="flex gap-4 text-small text-neutral-600">
                  <span>{meal.calories} cal</span>
                  <span>{meal.protein_grams}g protein</span>
                  <span>{meal.carbs_grams}g carbs</span>
                  <span>{meal.fat_grams}g fat</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="font-semibold text-neutral-900 mb-4">Meal Templates</h3>
        <div className="space-y-3">
          {[
            { name: 'Protein + Potatoes', cals: 500, protein: 40 },
            { name: 'Protein + Rice + Veggies', cals: 600, protein: 45 },
            { name: 'Eggs + Fruit', cals: 400, protein: 30 },
          ].map((template) => (
            <button
              key={template.name}
              className="w-full p-4 bg-neutral-50 rounded-md text-left hover:bg-neutral-100 transition-colors"
            >
              <p className="font-medium text-neutral-900 mb-1">{template.name}</p>
              <p className="text-small text-neutral-600">
                {template.cals} cal • {template.protein}g protein
              </p>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
