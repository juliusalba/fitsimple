import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { aiHealthExpert } from '../services/AIHealthExpert';
import { healthKitService } from '../services/HealthKitService';
import { 
  FireIcon, 
  ScaleIcon, 
  ClockIcon, 
  HeartIcon, 
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

export default function DashboardPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState<any>(null);
  const [aiRecommendations, setAiRecommendations] = useState<any>(null);
  const [healthKitData, setHealthKitData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [healthKitConnected, setHealthKitConnected] = useState(false);
  const [connectionStatus, setConnectionStatus] = useState<'idle' | 'connecting' | 'connected' | 'error'>('idle');

  useEffect(() => {
    // If no user, clear state and stop loading
    if (!user) {
      setProfile(null);
      setAiRecommendations(null);
      setHealthKitData(null);
      setLoading(false);
      return;
    }
    // When user becomes available, show loading and fetch data
    setLoading(true);
    loadDashboardData();
  }, [user]);

  async function loadDashboardData() {
    try {
      // Load user profile
      if (!user?.id) {
        console.warn('Dashboard: No user id available, skipping data load');
        return;
      }

      const { data: profileData } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', user.id)
        .maybeSingle();

      setProfile(profileData);

      // Get AI recommendations if profile exists
      if (profileData) {
        const recommendations = await aiHealthExpert.generateRecommendations(profileData);
        setAiRecommendations(recommendations);
      }

      // Check HealthKit connection status
      const connected = await healthKitService.isConnectedToHealthKit();
      setHealthKitConnected(connected);

      if (connected) {
        const progressData = await healthKitService.getProgressData(profileData);
        setHealthKitData(progressData);
      }
    } catch (err) {
      console.error('Error loading dashboard:', err);
    } finally {
      setLoading(false);
    }
  }

  async function connectHealthKit() {
    setConnectionStatus('connecting');
    try {
      const connected = await healthKitService.connect();
      if (connected) {
        setHealthKitConnected(true);
        setConnectionStatus('connected');
        // Reload data to show HealthKit info
        if (profile) {
          const progressData = await healthKitService.getProgressData(profile);
          setHealthKitData(progressData);
        }
      } else {
        setConnectionStatus('error');
      }
    } catch (err) {
      console.error('HealthKit connection error:', err);
      setConnectionStatus('error');
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-neutral-900 to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-neutral-400">Loading your personalized plan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 to-slate-900">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-900/30 to-teal-900/30 py-8 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-2xl font-bold text-white mb-2">Your Fitness Dashboard</h1>
          <p className="text-neutral-400">
            Personalized plan based on Kinobody methodology
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* HealthKit Connection Banner */}
        {!healthKitConnected && (
          <div className="mb-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between">
              <div className="flex items-center mb-4 sm:mb-0">
                <HeartIcon className="w-8 h-8 text-rose-500 mr-3" />
                <div>
                  <h3 className="font-bold text-white">Connect HealthKit</h3>
                  <p className="text-sm text-neutral-400">Sync your steps and calories burned</p>
                </div>
              </div>
              <button
                onClick={connectHealthKit}
                disabled={connectionStatus === 'connecting'}
                className={`px-6 py-3 rounded-xl font-medium transition-colors ${
                  connectionStatus === 'connecting'
                    ? 'bg-gray-600 text-gray-300 cursor-not-allowed'
                    : 'bg-gradient-to-r from-rose-600 to-pink-600 hover:from-rose-700 hover:to-pink-700 text-white'
                }`}
              >
                {connectionStatus === 'connecting' ? 'Connecting...' : 'Connect HealthKit'}
              </button>
            </div>
          </div>
        )}

        {/* Connection Status */}
        {connectionStatus === 'connected' && (
          <div className="mb-8 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl p-4">
            <div className="flex items-center text-emerald-400">
              <CheckCircleIcon className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">HealthKit connected successfully</span>
            </div>
          </div>
        )}

        {connectionStatus === 'error' && (
          <div className="mb-8 bg-rose-500/10 border border-rose-500/30 rounded-2xl p-4">
            <div className="flex items-center text-rose-400">
              <ExclamationTriangleIcon className="w-5 h-5 mr-2" />
              <span className="text-sm font-medium">Failed to connect HealthKit. Please try again.</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Stats */}
          <div className="lg:col-span-2 space-y-8">
            {/* Today's Summary */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-bold text-white mb-6">Today's Summary</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <ScaleIcon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {healthKitData?.today?.steps ? Math.round(healthKitData.today.steps).toLocaleString() : '--'}
                  </p>
                  <p className="text-xs text-neutral-400">Steps</p>
                </div>
                
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-orange-500 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <FireIcon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {healthKitData?.today?.caloriesBurned ? Math.round(healthKitData.today.caloriesBurned) : '--'}
                  </p>
                  <p className="text-xs text-neutral-400">Calories</p>
                </div>
                
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <HeartIcon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {healthKitData?.today?.heartRate ? healthKitData.today.heartRate : '--'}
                  </p>
                  <p className="text-xs text-neutral-400">BPM</p>
                </div>
                
                <div className="bg-white/5 rounded-xl p-4 text-center">
                  <div className="w-12 h-12 bg-gradient-to-br from-violet-500 to-purple-500 rounded-lg flex items-center justify-center mx-auto mb-2">
                    <ClockIcon className="w-6 h-6 text-white" />
                  </div>
                  <p className="text-2xl font-bold text-white">
                    {aiRecommendations?.workout?.duration || '--'}
                  </p>
                  <p className="text-xs text-neutral-400">Minutes</p>
                </div>
              </div>
            </div>

            {/* AI Recommendations */}
            {aiRecommendations && (
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
                <div className="flex items-center mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-lg flex items-center justify-center mr-3">
                    <ArrowTrendingUpIcon className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-white">AI-Powered Plan</h2>
                </div>
                
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-white mb-3 flex items-center">
                      <ScaleIcon className="w-5 h-5 text-emerald-400 mr-2" />
                      Workout Plan
                    </h3>
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-neutral-300 text-sm mb-2">
                        <span className="font-medium text-white">Type:</span> {aiRecommendations.workout.type}
                      </p>
                      <p className="text-neutral-300 text-sm mb-2">
                        <span className="font-medium text-white">Focus:</span> {aiRecommendations.workout.focus}
                      </p>
                      <p className="text-neutral-300 text-sm mb-2">
                        <span className="font-medium text-white">Duration:</span> {aiRecommendations.workout.duration} min
                      </p>
                      <p className="text-neutral-300 text-sm">
                        <span className="font-medium text-white">Frequency:</span> {aiRecommendations.workout.frequency}x/week
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-white mb-3 flex items-center">
                      <FireIcon className="w-5 h-5 text-amber-400 mr-2" />
                      Nutrition Plan
                    </h3>
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-neutral-300 text-sm mb-2">
                        <span className="font-medium text-white">Calories:</span> {aiRecommendations.nutrition.calorie_target} kcal
                      </p>
                      <p className="text-neutral-300 text-sm mb-2">
                        <span className="font-medium text-white">Protein:</span> {aiRecommendations.nutrition.protein_target}g
                      </p>
                      <p className="text-neutral-300 text-sm">
                        <span className="font-medium text-white">Timing:</span> {aiRecommendations.nutrition.meal_timing}
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-semibold text-white mb-3 flex items-center">
                      <HeartIcon className="w-5 h-5 text-rose-400 mr-2" />
                      Lifestyle Tips
                    </h3>
                    <div className="bg-white/5 rounded-xl p-4">
                      <p className="text-neutral-300 text-sm mb-2">
                        <span className="font-medium text-white">Sleep:</span> {aiRecommendations.lifestyle.sleep_recommendation}
                      </p>
                      <p className="text-neutral-300 text-sm">
                        <span className="font-medium text-white">Stress:</span> {aiRecommendations.lifestyle.stress_management}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Weekly Progress */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-bold text-white mb-6">Weekly Progress</h2>
              
              <div className="space-y-4">
                {healthKitData?.weekly ? (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Avg. Steps</span>
                      <span className="font-semibold text-white">
                        {Math.round(healthKitData.weekly.averageSteps).toLocaleString()}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Total Calories</span>
                      <span className="font-semibold text-white">
                        {Math.round(healthKitData.weekly.totalCalories)}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-neutral-400">Goal Days</span>
                      <span className="font-semibold text-white">
                        {healthKitData.weekly.daysGoalMet}/7
                      </span>
                    </div>
                  </>
                ) : (
                  <p className="text-neutral-500 text-center py-4">Connect HealthKit to see progress</p>
                )}
              </div>
            </div>

            {/* Goal Status */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10 p-6">
              <h2 className="text-xl font-bold text-white mb-6">Goal Status</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Weight Goal</span>
                  <span className="font-semibold text-white">
                    {profile?.current_weight || '--'}kg → {profile?.goal_weight || '--'}kg
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Physique Goal</span>
                  <span className="font-semibold text-white capitalize">
                    {profile?.physique_goal?.replace('_', ' ') || '--'}
                  </span>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-neutral-400">Workout Days</span>
                  <span className="font-semibold text-white">
                    {profile?.activity_level || '--'}/week
                  </span>
                </div>
              </div>
            </div>

            {/* AI Insights */}
            <div className="bg-gradient-to-br from-emerald-500/10 to-teal-500/10 rounded-2xl border border-emerald-500/20 p-6">
              <div className="flex items-center mb-4">
                <ChartBarIcon className="w-6 h-6 text-emerald-400 mr-2" />
                <h3 className="font-bold text-white">AI Insights</h3>
              </div>
              
              <p className="text-sm text-neutral-300">
                {aiRecommendations 
                  ? aiRecommendations.workout.notes 
                  : "Complete your profile to receive personalized AI recommendations"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}