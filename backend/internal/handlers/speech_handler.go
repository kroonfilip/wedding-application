package handlers

import (
	"context"
	"log"
	"strings"

	"net/http"
	"wedding-app/config"
	"wedding-app/internal"
	"wedding-app/internal/email"
	"wedding-app/internal/models"

	"github.com/gin-gonic/gin"
)

func HandleSpeeches() gin.HandlerFunc {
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
		var speechReq models.Speeches
		if err := c.ShouldBindJSON(&speechReq); err != nil {
			log.Printf("JSON binding error: %v", err)
			c.JSON(http.StatusBadRequest, gin.H{"error": "invalid data"})
			return
		}
		if err := validateEmailMessage(speechReq); err != nil {
			c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
			return
		}
		speechReq.Message = strings.TrimSpace(speechReq.Message)

		_, err = internal.DB.Exec(
			context.Background(),
			`INSERT INTO speeches (guest_id, wants_to_speak, message, submitted_at)
			VALUES ($1, $2, $3, Now())
			ON CONFLICT (guest_id)
			DO UPDATE SET wants_to_speak = EXCLUDED.wants_to_speak, message = EXCLUDED.message, submitted_at = NOW()`,
			guest.ID,
			speechReq.WantsToSpeak,
			speechReq.Message,
		)
		if err != nil {
			log.Printf("Databse error: %v", err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to save speech"})
			return

		}
		if speechReq.WantsToSpeak {
			cfg, _ := config.LoadConfig()

			err := email.SendSpeechNotification(cfg, guest.InvitationName, speechReq.Message)
			if err != nil {
				log.Printf("Failed to send speech email: %v", err)
			}
		}
		c.JSON(http.StatusOK, gin.H{"message": "speech request saved"})
	}
}
