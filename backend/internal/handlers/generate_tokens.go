package handlers

import (
	"context"
	"crypto/rand"
	"encoding/base64"
	"fmt"
	"net/http"
	"wedding-app/internal"

	"github.com/gin-gonic/gin"
)

func GenerateTokensHandler() gin.HandlerFunc {
	return func(c *gin.Context) {
		rows, err := internal.DB.Query(
			context.Background(),
			` SELECT id FROM guests 
				WHERE token IS NULL or token = ''`,
		)

		if err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "failed to query guests"})
			return
		}
		defer rows.Close()

		generated := 0
		failed := 0

		for rows.Next() {
			var id int
			rows.Scan(&id)

			token, err := generateTokens()
			if err != nil {
				failed++
				continue
			}

			_, err = internal.DB.Exec(
				context.Background(),
				`UPDATE guests SET token = $1 WHERE id = $2`,
				token, id)

			if err != nil {
				failed++
				continue
			}
			generated++
		}
		c.JSON(http.StatusOK, gin.H{
			"message":   fmt.Sprintf("generated %d tokens", generated),
			"generated": generated,
			"failed":    failed,
		})
	}
}

func generateTokens() (string, error) {
	bytes := make([]byte, 32)
	if _, err := rand.Read(bytes); err != nil {
		return "", err
	}
	return base64.URLEncoding.EncodeToString(bytes), nil
}
