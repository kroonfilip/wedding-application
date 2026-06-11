package models

import (
	"time"
)

type Guest struct {
	ID             int       `json:"id"`
	Token          string    `json:"token"`
	InvitationName string    `json:"invitation_name"`
	SongWish       *string   `json:"song_wish"`
	CreatedAt      time.Time `json:"created_at"`
	UpdatedAt      time.Time `json:"updated_at"`
}

type GuestMember struct {
	ID        int       `json:"id"`
	GuestID   int       `json:"guest_id"`
	FirstName string    `json:"first_name"`
	CreatedAt time.Time `json:"created_at"`
}

type RsvpResponses struct {
	ID               int       `json:"id"`
	GuestID          int       `json:"guest_id"`
	GuestMemberID    int       `json:"guest_member_id"`
	Attending        bool      `json:"attending"`
	DietRequirements string    `json:"diet_requirements"`
	Allergies        string    `json:"allergies"`
	SubmittedAt      time.Time `json:"submitted_at"`
	UpdatedAt        time.Time `json:"updated_at"`
	BusRide          bool      `json:"bus_ride"`
}

type Speeches struct {
	ID           int       `json:"id"`
	GuestID      int       `json:"guest_id"`
	WantsToSpeak bool      `json:"wants_to_speak"`
	Message      string    `json:"message"`
	SubmittedAt  time.Time `json:"submitted_at"`
}
