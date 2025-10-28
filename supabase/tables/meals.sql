CREATE TABLE meals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    nutrition_log_id UUID NOT NULL,
    meal_name TEXT NOT NULL,
    meal_time TIMESTAMPTZ,
    calories INTEGER,
    protein_grams INTEGER,
    carbs_grams INTEGER,
    fat_grams INTEGER,
    foods TEXT[],
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);