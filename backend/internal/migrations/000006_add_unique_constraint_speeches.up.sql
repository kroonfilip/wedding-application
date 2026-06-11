ALTER TABLE speeches 
ADD CONSTRAINT unique_guest_speech UNIQUE (guest_id);
