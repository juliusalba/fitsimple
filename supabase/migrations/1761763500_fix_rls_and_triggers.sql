-- Migration: fix_rls_and_triggers
-- Created at: 1761763500
-- Purpose: Replace incorrect 'anon' RLS with 'authenticated' and enforce per-user access.

-- Enable RLS on all relevant tables (idempotent)
ALTER TABLE IF EXISTS user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS workout_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS exercise_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS nutrition_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS progress_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS progress_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS personal_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS challenge_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS community_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS workout_programs ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS workout_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS template_exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS challenges ENABLE ROW LEVEL SECURITY;

-- Drop old policies (safe if they don't exist)
DROP POLICY IF EXISTS "Users can view own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can insert own profile" ON user_profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON user_profiles;

DROP POLICY IF EXISTS "Users can view own sessions" ON workout_sessions;
DROP POLICY IF EXISTS "Users can insert own sessions" ON workout_sessions;
DROP POLICY IF EXISTS "Users can update own sessions" ON workout_sessions;

DROP POLICY IF EXISTS "Users can view own sets" ON exercise_sets;
DROP POLICY IF EXISTS "Users can insert own sets" ON exercise_sets;
DROP POLICY IF EXISTS "Users can update own sets" ON exercise_sets;

DROP POLICY IF EXISTS "Users can view own nutrition" ON nutrition_logs;
DROP POLICY IF EXISTS "Users can insert own nutrition" ON nutrition_logs;
DROP POLICY IF EXISTS "Users can update own nutrition" ON nutrition_logs;

DROP POLICY IF EXISTS "Users can view own meals" ON meals;
DROP POLICY IF EXISTS "Users can insert own meals" ON meals;

DROP POLICY IF EXISTS "Users can view own checkins" ON progress_checkins;
DROP POLICY IF EXISTS "Users can insert own checkins" ON progress_checkins;

DROP POLICY IF EXISTS "Users can view own or public photos" ON progress_photos;
DROP POLICY IF EXISTS "Users can insert own photos" ON progress_photos;
DROP POLICY IF EXISTS "Users can update own photos" ON progress_photos;

DROP POLICY IF EXISTS "Users can view own PRs" ON personal_records;
DROP POLICY IF EXISTS "Users can insert own PRs" ON personal_records;

DROP POLICY IF EXISTS "Users can view challenge participants" ON challenge_participants;
DROP POLICY IF EXISTS "Users can insert own participation" ON challenge_participants;
DROP POLICY IF EXISTS "Users can update own participation" ON challenge_participants;

DROP POLICY IF EXISTS "Users can view public posts" ON community_posts;
DROP POLICY IF EXISTS "Users can insert own posts" ON community_posts;
DROP POLICY IF EXISTS "Users can update own posts" ON community_posts;

DROP POLICY IF EXISTS "Anyone can view programs" ON workout_programs;
DROP POLICY IF EXISTS "Anyone can view exercises" ON exercises;
DROP POLICY IF EXISTS "Anyone can view templates" ON workout_templates;
DROP POLICY IF EXISTS "Anyone can view template exercises" ON template_exercises;
DROP POLICY IF EXISTS "Anyone can view challenges" ON challenges;

-- Create corrected policies using 'authenticated' role and per-user ownership

-- user_profiles: authenticated users can manage their own row
CREATE POLICY user_profiles_select_authenticated ON user_profiles
  FOR SELECT USING (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY user_profiles_insert_authenticated ON user_profiles
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY user_profiles_update_authenticated ON user_profiles
  FOR UPDATE USING (auth.role() = 'authenticated' AND user_id = auth.uid());

-- workout_sessions: per-user ownership
CREATE POLICY workout_sessions_select_authenticated ON workout_sessions
  FOR SELECT USING (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY workout_sessions_insert_authenticated ON workout_sessions
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY workout_sessions_update_authenticated ON workout_sessions
  FOR UPDATE USING (auth.role() = 'authenticated' AND user_id = auth.uid());

-- exercise_sets: enforce ownership via session relationship
CREATE POLICY exercise_sets_select_authenticated ON exercise_sets
  FOR SELECT USING (
    auth.role() = 'authenticated' AND EXISTS (
      SELECT 1 FROM workout_sessions s WHERE s.id = session_id AND s.user_id = auth.uid()
    )
  );

CREATE POLICY exercise_sets_insert_authenticated ON exercise_sets
  FOR INSERT WITH CHECK (
    auth.role() = 'authenticated' AND EXISTS (
      SELECT 1 FROM workout_sessions s WHERE s.id = session_id AND s.user_id = auth.uid()
    )
  );

CREATE POLICY exercise_sets_update_authenticated ON exercise_sets
  FOR UPDATE USING (
    auth.role() = 'authenticated' AND EXISTS (
      SELECT 1 FROM workout_sessions s WHERE s.id = session_id AND s.user_id = auth.uid()
    )
  );

-- nutrition_logs: per-user ownership
CREATE POLICY nutrition_logs_select_authenticated ON nutrition_logs
  FOR SELECT USING (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY nutrition_logs_insert_authenticated ON nutrition_logs
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY nutrition_logs_update_authenticated ON nutrition_logs
  FOR UPDATE USING (auth.role() = 'authenticated' AND user_id = auth.uid());

-- meals: enforce via nutrition_logs relationship
CREATE POLICY meals_select_authenticated ON meals
  FOR SELECT USING (
    auth.role() = 'authenticated' AND EXISTS (
      SELECT 1 FROM nutrition_logs nl WHERE nl.id = nutrition_log_id AND nl.user_id = auth.uid()
    )
  );

CREATE POLICY meals_insert_authenticated ON meals
  FOR INSERT WITH CHECK (
    auth.role() = 'authenticated' AND EXISTS (
      SELECT 1 FROM nutrition_logs nl WHERE nl.id = nutrition_log_id AND nl.user_id = auth.uid()
    )
  );

-- progress_checkins: per-user ownership
CREATE POLICY progress_checkins_select_authenticated ON progress_checkins
  FOR SELECT USING (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY progress_checkins_insert_authenticated ON progress_checkins
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND user_id = auth.uid());

-- progress_photos: own or public view; modify own
CREATE POLICY progress_photos_select_authenticated ON progress_photos
  FOR SELECT USING (auth.role() = 'authenticated' AND (user_id = auth.uid() OR is_public = true));

CREATE POLICY progress_photos_insert_authenticated ON progress_photos
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY progress_photos_update_authenticated ON progress_photos
  FOR UPDATE USING (auth.role() = 'authenticated' AND user_id = auth.uid());

-- personal_records: per-user ownership
CREATE POLICY personal_records_select_authenticated ON personal_records
  FOR SELECT USING (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY personal_records_insert_authenticated ON personal_records
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND user_id = auth.uid());

-- challenge_participants: leaderboard visible to authenticated; update/insert own
CREATE POLICY challenge_participants_select_authenticated ON challenge_participants
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY challenge_participants_insert_authenticated ON challenge_participants
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY challenge_participants_update_authenticated ON challenge_participants
  FOR UPDATE USING (auth.role() = 'authenticated' AND user_id = auth.uid());

-- community_posts: public or own visibility; manage own posts
CREATE POLICY community_posts_select_authenticated ON community_posts
  FOR SELECT USING (auth.role() = 'authenticated' AND (is_public = true OR user_id = auth.uid()));

CREATE POLICY community_posts_insert_authenticated ON community_posts
  FOR INSERT WITH CHECK (auth.role() = 'authenticated' AND user_id = auth.uid());

CREATE POLICY community_posts_update_authenticated ON community_posts
  FOR UPDATE USING (auth.role() = 'authenticated' AND user_id = auth.uid());

-- public catalog tables: readable to authenticated users
CREATE POLICY workout_programs_select_authenticated ON workout_programs
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY exercises_select_authenticated ON exercises
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY workout_templates_select_authenticated ON workout_templates
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY template_exercises_select_authenticated ON template_exercises
  FOR SELECT USING (auth.role() = 'authenticated');

CREATE POLICY challenges_select_authenticated ON challenges
  FOR SELECT USING (auth.role() = 'authenticated');

-- Ensure updated_at is maintained on user_profiles
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS trigger AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS user_profiles_updated_at ON user_profiles;
CREATE TRIGGER user_profiles_updated_at
BEFORE UPDATE ON user_profiles
FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Optional: confirm demo user (run in SQL editor if needed)
-- UPDATE auth.users SET email_confirmed_at = now() WHERE email = 'demo@fitsimple.com';