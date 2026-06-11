CREATE TABLE speeches(
  id SERIAL PRIMARY KEY,
  guest_id INTEGER NOT NULL REFERENCES guests(id) ON DELETE CASCADE,
  wants_to_speak BOOLEAN NOT NULL DEFAULT TRUE,
  message TEXT,
  submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_speeches_guests_id ON speeches(guest_id);
