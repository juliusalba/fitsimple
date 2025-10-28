CREATE TABLE workout_programs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    physique_goal TEXT,
    workout_days_per_week INTEGER,
    duration_weeks INTEGER,
    difficulty_level TEXT,
    program_type TEXT,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMPTZ DEFAULT now()
);