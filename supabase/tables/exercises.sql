CREATE TABLE exercises (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    muscle_groups TEXT[],
    equipment_needed TEXT[],
    difficulty TEXT,
    video_url TEXT,
    thumbnail_url TEXT,
    form_cues TEXT[],
    is_compound BOOLEAN DEFAULT false,
    category TEXT,
    created_at TIMESTAMPTZ DEFAULT now()
);