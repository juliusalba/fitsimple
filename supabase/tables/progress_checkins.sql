CREATE TABLE progress_checkins (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    check_in_date DATE NOT NULL,
    weight_kg DECIMAL(5,2),
    waist_cm DECIMAL(5,2),
    chest_cm DECIMAL(5,2),
    arms_cm DECIMAL(5,2),
    body_fat_percentage DECIMAL(4,2),
    energy_level INTEGER,
    mood_level INTEGER,
    sleep_quality INTEGER,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);