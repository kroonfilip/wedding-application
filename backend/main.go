package main

import (
	"log"
	"os"
	"wedding-app/internal"

	"wedding-app/internal/routes"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	//"github.com/golang-migrate/migrate/v4"
	//_ "github.com/golang-migrate/migrate/v4/database/postgres"
	//_ "github.com/golang-migrate/migrate/v4/source/file"
)

func main() {
	dbConn := internal.InitDb()
	defer dbConn.Close()
	//m, err := migrate.New(
	//	"file://internal/migrations",
	//	os.Getenv("DATABASE_URL"),
	//)
	//if err != nil {
	//	log.Fatal("migrations init failed", err)
	//}

	//if err := m.Up(); err != nil && err != migrate.ErrNoChange {
	//log.Fatal("migrations failed", err)
	//}

	//	log.Println("Migrations applied successfully")

	r := gin.Default()
	r.SetTrustedProxies(nil)

	if os.Getenv("GIN_MODE") != "release" {
		r.Use(cors.New(cors.Config{
			AllowOrigins:     []string{"http://localhost:5173"},
			AllowMethods:     []string{"GET", "POST"},
			AllowHeaders:     []string{"Content-Type", "Authorization"},
			AllowCredentials: true,
		}))

	}
	log.Println("Setting up routes...") // Add this
	routes.SetupRoutes(r)
	log.Println("Routes set up, starting server...") // Add this
	r.Run(":8080")
}
