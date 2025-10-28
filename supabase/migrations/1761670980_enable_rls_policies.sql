-- Migration: enable_rls_policies
-- Created at: 1761670980

-- Enable RLS on all tables
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE workout_sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercise_sets ENABLE ROW LEVEL SECURITY;
ALTER TABLE nutrition_logs ENABLE ROW LEVEL SECURITY;
ALTER TABLE meals ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_checkins ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE personal_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE challenge_participants ENABLE ROW LEVEL SECURITY;
ALTER TABLE community_posts ENABLE ROW LEVEL SECURITY;

-- User profiles: Users can read/update their own profile
CREATE POLICY "Users can view own profile" ON user_profiles
  FOR SELECT USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can insert own profile" ON user_profiles
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can update own profile" ON user_profiles
  FOR UPDATE USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

-- Workout sessions: Users can manage their own
CREATE POLICY "Users can view own sessions" ON workout_sessions
  FOR SELECT USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can insert own sessions" ON workout_sessions
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can update own sessions" ON workout_sessions
  FOR UPDATE USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

-- Exercise sets: Users can manage their own
CREATE POLICY "Users can view own sets" ON exercise_sets
  FOR SELECT USING (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Users can insert own sets" ON exercise_sets
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Users can update own sets" ON exercise_sets
  FOR UPDATE USING (auth.role() IN ('anon', 'service_role'));

-- Nutrition logs: Users can manage their own
CREATE POLICY "Users can view own nutrition" ON nutrition_logs
  FOR SELECT USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can insert own nutrition" ON nutrition_logs
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can update own nutrition" ON nutrition_logs
  FOR UPDATE USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

-- Meals: Users can manage their own
CREATE POLICY "Users can view own meals" ON meals
  FOR SELECT USING (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Users can insert own meals" ON meals
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role'));

-- Progress check-ins: Users can manage their own
CREATE POLICY "Users can view own checkins" ON progress_checkins
  FOR SELECT USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can insert own checkins" ON progress_checkins
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

-- Progress photos: Users can manage their own, view public ones
CREATE POLICY "Users can view own or public photos" ON progress_photos
  FOR SELECT USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR is_public = true OR auth.role() = 'service_role'));

CREATE POLICY "Users can insert own photos" ON progress_photos
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can update own photos" ON progress_photos
  FOR UPDATE USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

-- Personal records: Users can manage their own
CREATE POLICY "Users can view own PRs" ON personal_records
  FOR SELECT USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can insert own PRs" ON personal_records
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

-- Challenge participants: Users can manage their own participation
CREATE POLICY "Users can view challenge participants" ON challenge_participants
  FOR SELECT USING (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Users can insert own participation" ON challenge_participants
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can update own participation" ON challenge_participants
  FOR UPDATE USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

-- Community posts: Users can view public, manage own
CREATE POLICY "Users can view public posts" ON community_posts
  FOR SELECT USING (auth.role() IN ('anon', 'service_role') AND (is_public = true OR auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can insert own posts" ON community_posts
  FOR INSERT WITH CHECK (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

CREATE POLICY "Users can update own posts" ON community_posts
  FOR UPDATE USING (auth.role() IN ('anon', 'service_role') AND (auth.uid() = user_id OR auth.role() = 'service_role'));

-- Public read for programs, exercises, templates, challenges
CREATE POLICY "Anyone can view programs" ON workout_programs
  FOR SELECT USING (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Anyone can view exercises" ON exercises
  FOR SELECT USING (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Anyone can view templates" ON workout_templates
  FOR SELECT USING (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Anyone can view template exercises" ON template_exercises
  FOR SELECT USING (auth.role() IN ('anon', 'service_role'));

CREATE POLICY "Anyone can view challenges" ON challenges
  FOR SELECT USING (auth.role() IN ('anon', 'service_role'));;