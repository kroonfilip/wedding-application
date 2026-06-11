package routes

import (
	"github.com/gin-gonic/gin"
	"time"
	"wedding-app/config"
	"wedding-app/internal/handlers"
	"wedding-app/internal/middleware"
)

func SetupRoutes(r *gin.Engine) {
	cfg, _ := config.LoadConfig()
	api := r.Group("/api")
	{
		api.GET("/guest", handlers.HandleGuest())
		api.GET("/rsvp-data", handlers.HandleRsvpResponses())
		api.POST("/rsvp", handlers.RSVPSubmission())
		api.POST("/speech", handlers.HandleSpeeches())
		api.GET("/health", func(c *gin.Context) {
			c.JSON(200, gin.H{
				"status":    "healthy",
				"timestamp": time.Now().Unix(),
			})
		})
	}

	admin := r.Group("/admin", middleware.BasicAuth(cfg.AdminUsername, cfg.AdminPassword))
	{
		admin.GET("/rsvps", handlers.GetAllRSVPs())
		admin.GET("/speeches", handlers.GetAllSpeeches())
		admin.GET("/stats", handlers.GetAdminStats())
		admin.POST("generate-tokens", handlers.GenerateTokensHandler())
	}
}
