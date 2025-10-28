import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Trophy, Users, TrendingUp, MessageSquare } from 'lucide-react';

export default function CommunityPage() {
  const { user } = useAuth();
  const [challenge, setChallenge] = useState<any>(null);
  const [participants, setParticipants] = useState<any[]>([]);
  const [posts, setPosts] = useState<any[]>([]);
  const [userParticipation, setUserParticipation] = useState<any>(null);

  useEffect(() => {
    loadCommunityData();
  }, [user]);

  async function loadCommunityData() {
    const { data: challengeData } = await supabase
      .from('challenges')
      .select('*')
      .eq('is_active', true)
      .maybeSingle();

    setChallenge(challengeData);

    if (challengeData) {
      const { data: participantsData } = await supabase
        .from('challenge_participants')
        .select('*')
        .eq('challenge_id', challengeData.id)
        .order('rank', { ascending: true })
        .limit(10);

      setParticipants(participantsData || []);

      const { data: userParticipationData } = await supabase
        .from('challenge_participants')
        .select('*')
        .eq('challenge_id', challengeData.id)
        .eq('user_id', user?.id)
        .maybeSingle();

      setUserParticipation(userParticipationData);
    }

    const { data: postsData } = await supabase
      .from('community_posts')
      .select('*')
      .eq('is_public', true)
      .order('created_at', { ascending: false })
      .limit(10);

    setPosts(postsData || []);
  }

  async function joinChallenge() {
    if (!challenge || !user) return;

    try {
      const { error } = await supabase
        .from('challenge_participants')
        .insert({
          challenge_id: challenge.id,
          user_id: user.id,
          status: 'active',
        });

      if (error) throw error;

      loadCommunityData();
      alert('Successfully joined the challenge!');
    } catch (err: any) {
      console.error('Error joining challenge:', err);
      alert('Failed to join challenge. Please try again.');
    }
  }

  function calculateDaysRemaining() {
    if (!challenge) return 0;
    const end = new Date(challenge.end_date);
    const now = new Date();
    const diff = end.getTime() - now.getTime();
    return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
  }

  const daysRemaining = calculateDaysRemaining();

  return (
    <div className="px-6 py-8">
      <h1 className="text-title font-bold text-neutral-900 mb-6">Community</h1>

      {challenge && (
        <div className="bg-gradient-to-r from-accent-50 to-primary-50 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Trophy className="w-6 h-6 text-accent-600" />
            <h2 className="font-bold text-neutral-900">{challenge.name}</h2>
          </div>

          <p className="text-body text-neutral-700 mb-4">{challenge.description}</p>

          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-small text-neutral-600">Prize</p>
              <p className="font-semibold text-neutral-900">{challenge.prize_description}</p>
            </div>
            <div className="text-right">
              <p className="text-small text-neutral-600">Time Remaining</p>
              <p className="font-semibold text-accent-600">{daysRemaining} days</p>
            </div>
          </div>

          {!userParticipation ? (
            <button
              onClick={joinChallenge}
              className="w-full h-12 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 transition-colors"
            >
              Join Challenge
            </button>
          ) : (
            <div className="bg-white rounded-md p-4">
              <div className="flex items-center justify-between">
                <span className="text-neutral-700">Your Status</span>
                <span className="font-semibold text-primary-600 capitalize">
                  {userParticipation.status}
                </span>
              </div>
              {userParticipation.rank && (
                <div className="flex items-center justify-between mt-2">
                  <span className="text-neutral-700">Current Rank</span>
                  <span className="font-bold text-accent-600">
                    #{userParticipation.rank}
                  </span>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-lg shadow-card p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-neutral-900">Leaderboard</h3>
        </div>

        {participants.length === 0 ? (
          <p className="text-body text-neutral-500 text-center py-8">
            No participants yet. Be the first to join!
          </p>
        ) : (
          <div className="space-y-3">
            {participants.map((participant, index) => (
              <div
                key={participant.id}
                className="flex items-center justify-between py-3 px-4 bg-neutral-50 rounded-md"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                    <span className="font-bold text-primary-600">{index + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium text-neutral-900">Participant {index + 1}</p>
                    {participant.current_weight_kg && participant.starting_weight_kg && (
                      <p className="text-small text-neutral-600">
                        Lost {(participant.starting_weight_kg - participant.current_weight_kg).toFixed(1)}kg
                      </p>
                    )}
                  </div>
                </div>
                {index < 3 && (
                  <Trophy
                    className={`w-5 h-5 ${
                      index === 0
                        ? 'text-yellow-500'
                        : index === 1
                        ? 'text-gray-400'
                        : 'text-orange-600'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-white rounded-lg shadow-card p-6">
        <div className="flex items-center gap-2 mb-4">
          <MessageSquare className="w-5 h-5 text-primary-600" />
          <h3 className="font-semibold text-neutral-900">Community Feed</h3>
        </div>

        {posts.length === 0 ? (
          <p className="text-body text-neutral-500 text-center py-8">
            No posts yet. Be the first to share your progress!
          </p>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <div
                key={post.id}
                className="pb-4 border-b border-neutral-100 last:border-0"
              >
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-neutral-200 rounded-full"></div>
                  <div>
                    <p className="font-medium text-neutral-900 text-small">User</p>
                    <p className="text-caption text-neutral-500">
                      {new Date(post.created_at).toLocaleDateString()}
                    </p>
                  </div>
                </div>
                <p className="text-body text-neutral-700 mb-2">{post.post_content}</p>
                <div className="flex items-center gap-4 text-small text-neutral-600">
                  <button className="flex items-center gap-1 hover:text-primary-600">
                    <Users className="w-4 h-4" />
                    {post.likes_count} likes
                  </button>
                  <button className="flex items-center gap-1 hover:text-primary-600">
                    <MessageSquare className="w-4 h-4" />
                    {post.comments_count} comments
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <button className="w-full mt-6 h-12 bg-primary-600 text-white font-semibold rounded-md hover:bg-primary-700 transition-colors">
          Share Your Progress
        </button>
      </div>
    </div>
  );
}
