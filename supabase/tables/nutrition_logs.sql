CREATE TABLE nutrition_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    log_date DATE NOT NULL,
    calories_consumed INTEGER,
    protein_grams INTEGER,
    carbs_grams INTEGER,
    fat_grams INTEGER,
    meal_count INTEGER DEFAULT 0,
    fast_started_at TIMESTAMPTZ,
    fast_ended_at TIMESTAMPTZ,
    fast_duration_hours DECIMAL(4,1),
    steps_count INTEGER DEFAULT 0,
    water_ml INTEGER DEFAULT 0,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);