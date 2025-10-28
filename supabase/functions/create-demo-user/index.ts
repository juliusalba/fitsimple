import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

Deno.serve(async (req) => {
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, PUT, DELETE, PATCH',
    'Access-Control-Max-Age': '86400',
    'Access-Control-Allow-Credentials': 'false'
  };

  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    // Initialize Supabase client with service role
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!;
    const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
    
    const supabase = createClient(supabaseUrl, supabaseServiceKey, {
      auth: {
        autoRefreshToken: false,
        persistSession: false
      }
    });

    // Demo user details
    const demoEmail = 'demo@fitsimple.com';
    const demoPassword = 'demo123';

    // Check if demo user already exists
    const { data: existingUsers } = await supabase.auth.admin.listUsers();
    const demoUserExists = existingUsers.users?.find(user => user.email === demoEmail);

    if (demoUserExists) {
      return new Response(
        JSON.stringify({ 
          success: true, 
          message: 'Demo user already exists',
          userId: demoUserExists.id 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Create demo user
    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email: demoEmail,
      password: demoPassword,
      email_confirm: true,
      user_metadata: {
        name: 'Demo User'
      }
    });

    if (authError) {
      throw new Error(`Auth error: ${authError.message}`);
    }

    const userId = authData.user.id;

    // Get workout programs for demo setup
    const { data: programs } = await supabase
      .from('workout_programs')
      .select('id')
      .eq('name', 'Greek God')
      .single();

    // Create complete user profile for demo
    const { error: profileError } = await supabase
      .from('user_profiles')
      .insert({
        user_id: userId,
        full_name: 'Demo User',
        email: demoEmail,
        physique_goal: 'build_muscle',
        current_weight: 175,
        goal_weight: 185,
        height_cm: 178, // 5'10"
        age: 28,
        gender: 'male',
        activity_level: 'moderate',
        workout_frequency: 3,
        fast_start_time: '20:00',
        fast_end_time: '12:00',
        eating_window_hours: 8,
        daily_calorie_target: 2200,
        daily_protein_target: 165,
        daily_step_goal: 8000,
        subscription_status: 'active',
        subscription_plan: 'lifetime',
        onboarding_completed: true,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      });

    if (profileError) {
      console.error('Profile creation error:', profileError);
      // Try to clean up auth user if profile creation fails
      await supabase.auth.admin.deleteUser(userId);
      throw new Error(`Profile error: ${profileError.message}`);
    }

    // Add some sample workout data for demo
    const { data: templates } = await supabase
      .from('workout_templates')
      .select('id')
      .eq('name', 'Workout A')
      .single();

    if (templates) {
      // Create a sample workout session
      const { data: sessionData } = await supabase
        .from('workout_sessions')
        .insert({
          user_id: userId,
          template_id: templates.id,
          completed_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(), // Yesterday
          duration: 45,
          notes: 'Great workout! Feeling strong.'
        })
        .select()
        .single();

      // Add sample exercise sets
      if (sessionData) {
        await supabase
          .from('exercise_sets')
          .insert([
            {
              user_id: userId,
              session_id: sessionData.id,
              exercise_id: '1', // Assuming exercise ID exists
              set_number: 1,
              weight: 185,
              reps: 6,
              rpe: 8
            },
            {
              user_id: userId,
              session_id: sessionData.id,
              exercise_id: '1',
              set_number: 2,
              weight: 165,
              reps: 8,
              rpe: 7
            }
          ]);
      }
    }

    // Add sample nutrition data
    const today = new Date().toISOString().split('T')[0];
    await supabase
      .from('nutrition_logs')
      .insert({
        user_id: userId,
        date: today,
        calories: 2200,
        protein: 165,
        carbs: 220,
        fat: 85,
        notes: 'Feeling great with IF schedule'
      });

    // Add sample progress checkin
    await supabase
      .from('progress_checkins')
      .insert({
        user_id: userId,
        date: today,
        weight: 175,
        body_fat_percentage: 12,
        muscle_mass: 153,
        notes: 'Progress is steady, feeling stronger'
      });

    return new Response(
      JSON.stringify({ 
        success: true, 
        message: 'Demo user created successfully',
        userId: userId,
        email: demoEmail,
        credentials: {
          email: demoEmail,
          password: demoPassword
        }
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error creating demo user:', error);
    
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});