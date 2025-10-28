import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Camera, TrendingUp, Award } from 'lucide-react';

export default function ProgressPage() {
  const { user } = useAuth();
  const [photos, setPhotos] = useState<any[]>([]);
  const [checkins, setCheckins] = useState<any[]>([]);
  const [prs, setPRs] = useState<any[]>([]);

  useEffect(() => {
    loadProgressData();
  }, [user]);

  async function loadProgressData() {
    const { data: photosData } = await supabase
      .from('progress_photos')
      .select('*')
      .eq('user_id', user?.id)
      .order('taken_at', { ascending: false })
      .limit(6);

    setPhotos(photosData || []);

    const { data: checkinsData } = await supabase
      .from('progress_checkins')
      .select('*')
      .eq('user_id', user?.id)
      .order('check_in_date', { ascending: false })
      .limit(10);

    setCheckins(checkinsData || []);

    const { data: prsData } = await supabase
      .from('personal_records')
      .select('*')
      .eq('user_id', user?.id)
      .order('pr_date', { ascending: false })
      .limit(5);

    if (prsData && prsData.length > 0) {
      const exerciseIds = prsData.map(pr => pr.exercise_id);
      const { data: exercisesData } = await supabase
        .from('exercises')
        .select('id, name')
        .in('id', exerciseIds);

      const combined = prsData.map(pr => ({
        ...pr,
        exercises: exercisesData?.find(ex => ex.id === pr.exercise_id)
      }));

      setPRs(combined);
    } else {
      setPRs([]);
    }
  }

  async function handlePhotoUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;

      try {
        const { data, error } = await supabase.functions.invoke('upload-progress-photo', {
          body: {
            imageData: base64,
            fileName: file.name,
            photoType: 'progress',
            isPublic: false,
          },
        });

        if (error) throw error;

        loadProgressData();
        alert('Photo uploaded successfully!');
      } catch (err: any) {
        console.error('Upload error:', err);
        alert('Failed to upload photo. Please try again.');
      }
    };

    reader.readAsDataURL(file);
  }

  return (
    <div className="px-6 py-8">
      <h1 className="text-title font-bold text-neutral-900 mb-6">Progress Hub</h1>

      <div className="bg-white rounded-lg shadow-card p-6 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-neutral-900">Progress Photos</h3>
          <label className="flex items-center gap-2 text-primary-600 font-medium cursor-pointer">
            <Camera className="w-5 h-5" />
            Add Photo
            <input
              type="file"
              accept="image/*"
              onChange={handlePhotoUpload}
              className="hidden"
            />
          </label>
        </div>

        {photos.length === 0 ? (
          <div className="text-center py-12 bg-neutral-50 rounded-md">
            <Camera className="w-12 h-12 text-neutral-400 mx-auto mb-3" />
            <p className="text-body text-neutral-600 mb-4">
              No progress photos yet
            </p>
            <p className="text-small text-neutral-500">
              Take your first photo to track your transformation
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3">
            {photos.map((photo) => (
              <div key={photo.id} className="aspect-square rounded-md overflow-hidden bg-neutral-100">
                <img
                  src={photo.photo_url}
                  alt="Progress"
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-card p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-neutral-900">Body Metrics</h3>
        </div>

        {checkins.length === 0 ? (
          <p className="text-body text-neutral-500 text-center py-8">
            No check-ins recorded yet
          </p>
        ) : (
          <div className="space-y-4">
            {checkins.slice(0, 5).map((checkin) => (
              <div
                key={checkin.id}
                className="flex justify-between items-center py-3 border-b border-neutral-100 last:border-0"
              >
                <div>
                  <p className="font-medium text-neutral-900">
                    {new Date(checkin.check_in_date).toLocaleDateString()}
                  </p>
                  <p className="text-small text-neutral-600">
                    Weight: {checkin.weight_kg}kg • Waist: {checkin.waist_cm}cm
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        <button className="w-full mt-6 h-12 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 transition-colors">
          Log Weekly Check-In
        </button>
      </div>

      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-accent-500" />
          <h3 className="font-semibold text-neutral-900">Personal Records</h3>
        </div>

        {prs.length === 0 ? (
          <p className="text-body text-neutral-500 text-center py-8">
            No PRs recorded yet. Start logging workouts!
          </p>
        ) : (
          <div className="space-y-4">
            {prs.map((pr) => (
              <div
                key={pr.id}
                className="flex justify-between items-center py-3 border-b border-neutral-100 last:border-0"
              >
                <div>
                  <p className="font-medium text-neutral-900">{pr.exercises?.name}</p>
                  <p className="text-small text-neutral-600">
                    {new Date(pr.pr_date).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-primary-600">{pr.weight_kg}kg</p>
                  <p className="text-small text-neutral-600">{pr.reps} reps</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
