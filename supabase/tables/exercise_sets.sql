CREATE TABLE exercise_sets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID NOT NULL,
    exercise_id UUID NOT NULL,
    set_number INTEGER,
    reps INTEGER,
    weight_kg DECIMAL(6,2),
    rpe INTEGER,
    is_warmup BOOLEAN DEFAULT false,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);