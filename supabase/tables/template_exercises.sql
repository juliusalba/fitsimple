CREATE TABLE template_exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    template_id UUID NOT NULL,
    exercise_id UUID NOT NULL,
    order_index INTEGER,
    sets INTEGER,
    rep_range_min INTEGER,
    rep_range_max INTEGER,
    rest_seconds INTEGER,
    training_type TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);