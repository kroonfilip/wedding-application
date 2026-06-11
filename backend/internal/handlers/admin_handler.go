package handlers

import (
	"context"
	"log"
	"net/http"
	"wedding-app/internal"

	"github.com/gin-gonic/gin"
)

func GetAllRSVPs() gin.HandlerFunc {
	return func(c *gin.Context) {
		rows, err := internal.DB.Query(
			context.Background(),
			`SELECT
			g.invitation_name,
			gm.first_name,
			r.attending,
			COALESCE(r.diet_requirements, '') as dietary_requirements,
			COALESCE(r.allergies, '') as allergies
			FROM guests g
			JOIN guest_members gm ON g.id = gm.guest_id
			LEFT JOIN rsvp_responses r ON gm.id = r.guest_member_id
			ORDER BY g.invitation_name, gm.first_name`,
		)

		if err != nil {
			log.Printf("Error fetching from db: %v", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to fetch rsvps"})
			return
		}

		defer rows.Close()

		var rsvps []map[string]interface{}
		for rows.Next() {
			var invitationName, firstName, dietary, allergies string
			var attending *bool
			err := rows.Scan(&invitationName, &firstName, &attending, &dietary, &allergies)
			if err != nil {
				log.Printf("error scanning row: %v", err)
				c.JSON(http.StatusInternalServerError, gin.H{"error": "error scaning row"})
				return

			}

			rsvps = append(rsvps, map[string]interface{}{
				"invitation_name":   invitationName,
				"first_name":        firstName,
				"attending":         attending,
				"diet_requirements": dietary,
				"allergies":         allergies,
			})

		}
		c.JSON(http.StatusOK, gin.H{
			"rsvps": rsvps,
			"total": len(rsvps),
		})
	}
}

func GetAllSpeeches() gin.HandlerFunc {
	return func(c *gin.Context) {
		rows, err := internal.DB.Query(
			context.Background(),
			`SELECT
				g.invitation_name,
				s.message,
				s.submitted_at
				FROM speeches s
				JOIN guests g ON s.guest_id = g.guest_id
				WHERE s.wants_to_speak = true
				ORDER BY s.submitted_at DESC`,
		)

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "error fetching speeches"})
			return
		}
		defer rows.Close()

		var speeches []map[string]interface{}
		for rows.Next() {
			var name, message string
			var submittedAt interface{}

			err := rows.Scan(&name, &message, &submittedAt)
			if err != nil {
				c.JSON(http.StatusInternalServerError, gin.H{"error": "error scanning speech rows"})
				return
			}
			speeches = append(speeches, map[string]interface{}{
				"guest_name":   name,
				"message":      message,
				"submitted_at": submittedAt,
			})
		}
		c.JSON(http.StatusOK, gin.H{
			"speeches": speeches,
			"total":    len(speeches),
		})
	}
}

func GetAdminStats() gin.HandlerFunc {
	return func(c *gin.Context) {
		var totalGuests, totalAttending, totalNotAttending, totalPending, totalBusRides int
		var totalSpeeches int

		internal.DB.QueryRow(context.Background(), "SELECT COUNT(*) FROM guest_members").Scan(&totalGuests)

		internal.DB.QueryRow(context.Background(), "SELECT COUNT(*) FROM rsvp_responses WHERE attending = true").Scan(&totalAttending)

		internal.DB.QueryRow(context.Background(), "SELECT COUNT(*) FROM rsvp_responses WHERE attending = false").Scan(&totalNotAttending)

		totalPending = totalGuests - totalAttending - totalNotAttending

		internal.DB.QueryRow(context.Background(), "SELECT COUNT(*) FROM speeches WHERE wants_to_speak = true").Scan(&totalSpeeches)

		internal.DB.QueryRow(context.Background(), "SELECT COUNT(*) FROM rsvp_responses WHERE bus_ride = true AND attending = true").Scan(&totalBusRides)

		c.JSON(http.StatusOK, gin.H{
			"total_guests":        totalGuests,
			"total_attending":     totalAttending,
			"total_not_attending": totalNotAttending,
			"total_pending":       totalPending,
			"total_speeches":      totalSpeeches,
			"total_bus_rides":     totalBusRides,
		})
	}
}
