import { useEffect, useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Activity, Flame, Footprints, TrendingUp, Clock, ChevronRight } from 'lucide-react';

export default function DashboardPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [todayNutrition, setTodayNutrition] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
  }, [user]);

  async function loadDashboardData() {
    try {
      const { data: profileData } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', user?.id)
        .maybeSingle();

      setProfile(profileData);

      const today = new Date().toISOString().split('T')[0];
      const { data: nutritionData } = await supabase
        .from('nutrition_logs')
        .select('*')
        .eq('user_id', user?.id)
        .eq('log_date', today)
        .maybeSingle();

      setTodayNutrition(nutritionData);
    } catch (err) {
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  }

  function calculateFastingStatus() {
    if (!profile?.fast_start_time || !profile?.fast_end_time) return { hours: 0, minutes: 0, isFasting: false };
    
    const now = new Date();
    const [endHour, endMin] = profile.fast_end_time.split(':').map(Number);
    const fastEnd = new Date();
    fastEnd.setHours(endHour, endMin, 0);

    if (now < fastEnd) {
      const diff = fastEnd.getTime() - now.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      return { hours, minutes, isFasting: true };
    }
    
    return { hours: 0, minutes: 0, isFasting: false };
  }

  const fastingStatus = calculateFastingStatus();
  const caloriesConsumed = todayNutrition?.calories_consumed || 0;
  const proteinConsumed = todayNutrition?.protein_grams || 0;
  const stepsToday = todayNutrition?.steps_count || 0;

  const caloriesRemaining = (profile?.daily_calorie_target || 2000) - caloriesConsumed;
  const proteinRemaining = (profile?.daily_protein_target || 150) - proteinConsumed;

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-700">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="px-6 py-8">
      <div className="mb-8">
        <h1 className="text-title font-bold text-neutral-900 mb-2">
          Welcome back, {profile?.full_name?.split(' ')[0] || 'Champion'}
        </h1>
        <p className="text-body text-neutral-700">Here's your daily overview</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-white rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-2 mb-2">
            <Flame className="w-5 h-5 text-primary-600" />
            <span className="text-small text-neutral-700">Calories</span>
          </div>
          <p className="text-subtitle font-bold text-neutral-900">{caloriesRemaining}</p>
          <p className="text-caption text-neutral-500">remaining</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-5 h-5 text-secondary-500" />
            <span className="text-small text-neutral-700">Protein</span>
          </div>
          <p className="text-subtitle font-bold text-neutral-900">{proteinConsumed}g</p>
          <p className="text-caption text-neutral-500">of {profile?.daily_protein_target || 150}g</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-2 mb-2">
            <Footprints className="w-5 h-5 text-accent-500" />
            <span className="text-small text-neutral-700">Steps</span>
          </div>
          <p className="text-subtitle font-bold text-neutral-900">{stepsToday.toLocaleString()}</p>
          <p className="text-caption text-neutral-500">of {(profile?.daily_step_goal || 10000).toLocaleString()}</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-card">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-5 h-5 text-primary-600" />
            <span className="text-small text-neutral-700">Workouts</span>
          </div>
          <p className="text-subtitle font-bold text-neutral-900">0/3</p>
          <p className="text-caption text-neutral-500">this week</p>
        </div>
      </div>

      {fastingStatus.isFasting && (
        <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-lg p-6 mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Clock className="w-6 h-6 text-primary-600" />
              <h3 className="font-semibold text-neutral-900">Fasting Window</h3>
            </div>
            <span className="text-small text-neutral-700">Active</span>
          </div>
          <div className="text-center py-4">
            <p className="text-hero font-bold text-neutral-900">
              {fastingStatus.hours}h {fastingStatus.minutes}m
            </p>
            <p className="text-small text-neutral-600">until eating window</p>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-card p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-neutral-900">Today's Workout</h3>
          <ChevronRight className="w-5 h-5 text-neutral-500" />
        </div>
        <p className="text-body text-neutral-700 mb-4">Workout A - Push Focus</p>
        <div className="space-y-2 text-small text-neutral-600">
          <p>Incline Bench Press: 3x4-6</p>
          <p>Standing Press: 3x4-6</p>
          <p>Weighted Dips: 2x6-8</p>
          <p>+ 1 accessory exercise</p>
        </div>
        <button className="w-full mt-6 h-12 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 transition-colors">
          Start Workout
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button className="bg-white rounded-lg p-6 shadow-card text-left hover:shadow-card-hover transition-shadow">
          <span className="text-body font-semibold text-neutral-900">Log Meal</span>
        </button>
        <button className="bg-white rounded-lg p-6 shadow-card text-left hover:shadow-card-hover transition-shadow">
          <span className="text-body font-semibold text-neutral-900">Add Photo</span>
        </button>
      </div>
    </div>
  );
}
