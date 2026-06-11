CREATE TABLE rsvp_responses(
  id SERIAL PRIMARY KEY,
  guest_id INTEGER NOT NULL REFERENCES guests(id) ON DELETE CASCADE,
  guest_member_id INTEGER NOT NULL REFERENCES guest_members(id) ON DELETE CASCADE,
  attending BOOLEAN NOT NULL,
  diet_requirements TEXT,
  allergies TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_rsvp_responses_guest_id ON rsvp_responses(guest_id);
CREATE INDEX idx_rsvp_responses_guest_member_id ON rsvp_responses(guest_member_id);
