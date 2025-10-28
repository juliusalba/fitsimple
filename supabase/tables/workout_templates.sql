CREATE TABLE workout_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    program_id UUID NOT NULL,
    workout_name TEXT NOT NULL,
    workout_type TEXT,
    day_of_week INTEGER,
    order_index INTEGER,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);