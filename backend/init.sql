CREATE TABLE IF NOT EXISTS guests (
  id SERIAL PRIMARY KEY,
  token VARCHAR(255) UNIQUE,
  invitation_name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS guest_members (
  id SERIAL PRIMARY KEY,
  guest_id INTEGER NOT NULL REFERENCES guests(id) ON DELETE CASCADE,
  first_name VARCHAR(255) NOT NULL,
  last_name VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rsvp_responses (
  id SERIAL PRIMARY KEY,
  guest_id INTEGER REFERENCES guests(id) ON DELETE CASCADE,
  guest_member_id INTEGER REFERENCES guest_members(id) ON DELETE CASCADE,
  attending BOOLEAN NOT NULL DEFAULT false,
  diet_requirements TEXT,
  allergies TEXT,
  submitted_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(guest_id, guest_member_id)
);

CREATE TABLE IF NOT EXISTS speeches (
    id SERIAL PRIMARY KEY,
    guest_id INTEGER REFERENCES guests(id) ON DELETE CASCADE UNIQUE,
    wants_to_speak BOOLEAN NOT NULL DEFAULT false,
    message TEXT,
    submitted_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_guests_token ON guests(token);

-- Foreign key indexes (for joins)
CREATE INDEX IF NOT EXISTS idx_guest_members_guest_id ON guest_members(guest_id);
CREATE INDEX IF NOT EXISTS idx_rsvp_responses_guest_id ON rsvp_responses(guest_id);
CREATE INDEX IF NOT EXISTS idx_rsvp_responses_guest_member_id ON rsvp_responses(guest_member_id);
CREATE INDEX IF NOT EXISTS idx_speeches_guest_id ON speeches(guest_id);



INSERT INTO guests (token, invitation_name) 
VALUES ('test-token-123', 'Test Guest') 
ON CONFLICT (token) DO NOTHING;

INSERT INTO guest_members (guest_id, first_name, last_name)
SELECT id, 'Test', 'Person' FROM guests WHERE token = 'test-token-123'
ON CONFLICT DO NOTHING;

