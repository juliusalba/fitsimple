import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Play, Check, Clock } from 'lucide-react';

export default function WorkoutPage() {
  const [exercises, setExercises] = useState<any[]>([]);
  const [activeSession, setActiveSession] = useState<any>(null);
  const [currentExercise, setCurrentExercise] = useState(0);

  useEffect(() => {
    loadWorkoutTemplate();
  }, []);

  async function loadWorkoutTemplate() {
    // Get template exercises
    const { data: templateData } = await supabase
      .from('template_exercises')
      .select('*')
      .eq('template_id', '2ecf2c49-d2b6-4fdf-8fba-991ef063f8cc')
      .order('order_index', { ascending: true });

    if (templateData && templateData.length > 0) {
      // Get exercise details separately
      const exerciseIds = templateData.map(te => te.exercise_id);
      const { data: exercisesData } = await supabase
        .from('exercises')
        .select('*')
        .in('id', exerciseIds);

      // Combine the data
      const combined = templateData.map(te => ({
        ...te,
        exercises: exercisesData?.find(ex => ex.id === te.exercise_id)
      }));

      setExercises(combined);
    }
  }

  function startWorkout() {
    setActiveSession({
      started: Date.now(),
      exercises: exercises.map(e => ({ ...e, completed: false }))
    });
  }

  return (
    <div className="px-6 py-8">
      <h1 className="text-title font-bold text-neutral-900 mb-6">Workout A - Push Focus</h1>

      {!activeSession ? (
        <div>
          <div className="bg-white rounded-lg p-6 shadow-card mb-6">
            <h3 className="font-semibold text-neutral-900 mb-4">Today's Exercises</h3>
            <div className="space-y-4">
              {exercises.map((ex, idx) => (
                <div key={idx} className="flex items-center justify-between py-3 border-b border-neutral-100 last:border-0">
                  <div>
                    <p className="font-medium text-neutral-900">{ex.exercises?.name}</p>
                    <p className="text-small text-neutral-600">
                      {ex.sets} sets × {ex.rep_range_min}-{ex.rep_range_max} reps
                    </p>
                  </div>
                  <span className="text-caption text-neutral-500">{ex.rest_seconds}s rest</span>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={startWorkout}
            className="w-full h-14 bg-primary-600 text-white font-semibold rounded-md flex items-center justify-center gap-2 hover:bg-primary-700 transition-colors"
          >
            <Play className="w-5 h-5" />
            Start Workout
          </button>
        </div>
      ) : (
        <div>
          <div className="bg-primary-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-primary-600" />
                <span className="font-semibold text-neutral-900">Active Session</span>
              </div>
              <span className="text-small text-neutral-700">
                {Math.floor((Date.now() - activeSession.started) / 60000)} min
              </span>
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow-card mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-neutral-900">
                {activeSession.exercises[currentExercise]?.exercises?.name}
              </h3>
              <span className="text-small text-neutral-600">
                {currentExercise + 1} / {activeSession.exercises.length}
              </span>
            </div>

            <p className="text-body text-neutral-700 mb-4">
              {activeSession.exercises[currentExercise]?.sets} sets × {' '}
              {activeSession.exercises[currentExercise]?.rep_range_min}-
              {activeSession.exercises[currentExercise]?.rep_range_max} reps
            </p>

            <div className="bg-neutral-50 rounded-md p-4 mb-6">
              <p className="text-small text-neutral-700 mb-2">Rest Time</p>
              <p className="text-subtitle font-bold text-neutral-900">
                {activeSession.exercises[currentExercise]?.rest_seconds}s
              </p>
            </div>

            <div className="space-y-3">
              {[1, 2, 3].slice(0, activeSession.exercises[currentExercise]?.sets).map((set) => (
                <div key={set} className="flex items-center gap-3">
                  <span className="w-8 text-small text-neutral-600">Set {set}</span>
                  <input
                    type="number"
                    placeholder="Weight"
                    className="flex-1 h-12 px-3 border border-neutral-200 rounded-md"
                  />
                  <input
                    type="number"
                    placeholder="Reps"
                    className="flex-1 h-12 px-3 border border-neutral-200 rounded-md"
                  />
                </div>
              ))}
            </div>

            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setCurrentExercise(Math.max(0, currentExercise - 1))}
                disabled={currentExercise === 0}
                className="flex-1 h-12 border-2 border-neutral-200 rounded-md font-semibold disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={() => {
                  if (currentExercise < activeSession.exercises.length - 1) {
                    setCurrentExercise(currentExercise + 1);
                  } else {
                    setActiveSession(null);
                    setCurrentExercise(0);
                  }
                }}
                className="flex-1 h-12 bg-primary-600 text-white font-semibold rounded-md flex items-center justify-center gap-2"
              >
                {currentExercise < activeSession.exercises.length - 1 ? 'Next Exercise' : 'Complete'}
                <Check className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
