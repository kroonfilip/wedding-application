package handlers

import (
	"context"
	"log"
	"net/http"
	"strings"
	"wedding-app/config"
	"wedding-app/internal"
	"wedding-app/internal/email"
	"wedding-app/internal/models"

	"github.com/gin-gonic/gin"
)

func getGuestByToken(token string) (*models.Guest, error) {
	var guest models.Guest

	err := internal.DB.QueryRow(
		context.Background(),
		"SELECT id, token, invitation_name, song_wish, created_at FROM guests WHERE token = $1",
		token,
	).Scan(&guest.ID, &guest.Token, &guest.InvitationName, &guest.SongWish, &guest.CreatedAt)

	if err != nil {
		return nil, err
	}
	return &guest, nil
}

func getGuestMembers(guestID int) ([]models.GuestMember, error) {
	rows, err := internal.DB.Query(
		context.Background(),
		"SELECT id, guest_id, first_name, created_at FROM guest_members WHERE guest_id = $1",
		guestID,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var members []models.GuestMember
	for rows.Next() {
		var member models.GuestMember
		err := rows.Scan(&member.ID, &member.GuestID, &member.FirstName, &member.CreatedAt)

		if err != nil {
			return nil, err

		}
		members = append(members, member)
	}
	return members, nil
}

func HandleRsvpResponses() gin.HandlerFunc {
	return func(c *gin.Context) {
		//1. Get token from query param
		//2. validate that token exists
		//3. query db
		//4. get guest information for auto-filled form
		//5. handle form submission
		//6. handle errors
		log.Println("🔥 HANDLER CALLED")
		token := c.Query("token")
		if token == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "token required"})
			return
		}
		guest, err := getGuestByToken(token)
		if err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "guest not found"})
			return
		}
		members, err := getGuestMembers(guest.ID)
		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "error fetching data"})
		}

		existingRSVP, _ := getExistingRSVP(guest.ID)
		if err != nil {
			log.Printf("error fetching existing data: %v", err)
			existingRSVP = []models.RsvpResponses{}
		}
		log.Printf("Guest ID: %d, Existing RSVP count: %d", guest.ID, len(existingRSVP)) // ADD THIS
		log.Printf("Existing RSVP data: %+v", existingRSVP)                              // ADD THIS

		c.JSON(http.StatusOK, gin.H{
			"guest":         guest,
			"members":       members,
			"existing_rsvp": existingRSVP,
		})
	}
}

func getExistingRSVP(guestID int) ([]models.RsvpResponses, error) {
	rows, err := internal.DB.Query(
		context.Background(),
		"SELECT id, guest_id, guest_member_id, attending, diet_requirements, allergies, bus_ride FROM rsvp_responses WHERE guest_id = $1",
		guestID,
	)
	if err != nil {
		return nil, err
	}
	defer rows.Close()

	var responses []models.RsvpResponses
	for rows.Next() {
		var rsvp models.RsvpResponses
		err := rows.Scan(&rsvp.ID, &rsvp.GuestID, &rsvp.GuestMemberID, &rsvp.Attending, &rsvp.DietRequirements, &rsvp.Allergies, &rsvp.BusRide)
		if err != nil {
			return nil, err
		}
		responses = append(responses, rsvp)
	}
	return responses, nil
}

func RSVPSubmission() gin.HandlerFunc {
	return func(c *gin.Context) {

		token := c.Query("token")
		if token == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "token required"})
			return
		}
		guest, err := getGuestByToken(token)
		if err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "guest not found"})
			return
		}

		var rsvpForm struct {
			Responses []models.RsvpResponses `json:"responses"`
			SongWish  string                 `json:"song_wish"`
		}
		if err := c.ShouldBindJSON(&rsvpForm); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid form data"})
			return
		}

		for _, res := range rsvpForm.Responses {
			if err := validateForm(res); err != nil {
				c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
				return
			}
		}

		for _, response := range rsvpForm.Responses {
			response.Allergies = strings.TrimSpace(response.Allergies)
			response.DietRequirements = strings.TrimSpace(response.DietRequirements)
			_, err = internal.DB.Exec(
				context.Background(),
				`INSERT INTO rsvp_responses (guest_id, guest_member_id, attending, diet_requirements, allergies, submitted_at, updated_at, bus_ride) 
		VALUES ($1, $2, $3, $4, $5, Now(), Now(), $6)
		ON CONFLICT (guest_id, guest_member_id)
		DO UPDATE SET
		attending = EXCLUDED.attending,
		diet_requirements = EXCLUDED.diet_requirements,
		allergies = EXCLUDED.allergies,
		bus_ride = EXCLUDED.bus_ride,
		updated_at = NOW()`,
				guest.ID,
				response.GuestMemberID,
				response.Attending,
				response.DietRequirements,
				response.Allergies,
				response.BusRide,
			)
			if err != nil {
				c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to update rsvp form"})
				return
			}

		}
		if rsvpForm.SongWish != "" {
			songWish := strings.TrimSpace(rsvpForm.SongWish)
			_, err := internal.DB.Exec(
				context.Background(),
				"UPDATE guests SET song_wish = $1 WHERE id = $2",
				songWish, guest.ID,
			)
			if err != nil {
				c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save song wish"})
				return
			}
			cfg, _ := config.LoadConfig()
			if err := email.SendSongRequest(cfg, guest.InvitationName, songWish); err != nil {
				log.Printf("failed to send song request email: %v", err)
			}
		}
		c.JSON(http.StatusOK, gin.H{
			"message": "succesfully updated rsvp form",
		})
	}
}
