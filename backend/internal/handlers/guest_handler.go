package handlers

import (
	"context"
	"fmt"

	"net/http"
	"wedding-app/internal"
	"wedding-app/internal/models"

	"github.com/gin-gonic/gin"
)

func HandleGuest() gin.HandlerFunc {
	return func(c *gin.Context) {
		//1. Get token from query param
		//2. Validate that token exiss
		//3. Query db
		//4. Handle errors
		//5. Return JSON

		var guest models.Guest
		token := c.Query("token")
		if token == "" {

			c.JSON(http.StatusBadRequest, gin.H{"error": "could not read token"})
			return
		}
		fmt.Println("token", token)
		err := internal.DB.QueryRow(
			context.Background(),
			"SELECT id, token, invitation_name, song_wish, created_at, updated_at FROM guests WHERE token = $1",
			token,
		).Scan(&guest.ID, &guest.Token, &guest.InvitationName, &guest.SongWish, &guest.CreatedAt, &guest.UpdatedAt)

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to retrieve guest information"})
			return
		}

		c.JSON(http.StatusOK, guest)
	}
}
