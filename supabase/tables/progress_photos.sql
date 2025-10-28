CREATE TABLE progress_photos (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL,
    photo_url TEXT NOT NULL,
    photo_type TEXT NOT NULL,
    taken_at TIMESTAMPTZ DEFAULT now(),
    weight_kg DECIMAL(5,2),
    notes TEXT,
    is_public BOOLEAN DEFAULT false,
    created_at TIMESTAMPTZ DEFAULT now()
);