ALTER TABLE rsvp_responses
ADD CONSTRAINT unique_guest_member UNIQUE (guest_id, guest_member_id);
