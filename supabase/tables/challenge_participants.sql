CREATE TABLE challenge_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    challenge_id UUID NOT NULL,
    user_id UUID NOT NULL,
    joined_at TIMESTAMPTZ DEFAULT now(),
    starting_weight_kg DECIMAL(5,2),
    current_weight_kg DECIMAL(5,2),
    before_photo_url TEXT,
    after_photo_url TEXT,
    status TEXT DEFAULT 'active',
    rank INTEGER,
    created_at TIMESTAMPTZ DEFAULT now()
);