package internal

import (
	"context"
	"fmt"
	"log"
	"time"
	"wedding-app/config"

	"github.com/jackc/pgx/v5/pgxpool"
)

var DB *pgxpool.Pool

func InitDb() *pgxpool.Pool {
	cfg, err := config.LoadConfig()

	if err != nil {
		log.Printf("could not load config file: %v", err)
	}

	connStr := fmt.Sprintf("postgres://%s:%s@%s:%d/%s",
		cfg.DBUsername, cfg.DBPassword, cfg.DBHost, cfg.DBPort, cfg.DBName)

	poolConfig, err := pgxpool.ParseConfig(connStr)
	if err != nil {
		log.Fatalf("Unable to parse db config: %v", err)
	}

	poolConfig.MaxConns = 10
	poolConfig.HealthCheckPeriod = 30 * time.Second
	DB, err = pgxpool.NewWithConfig(context.Background(), poolConfig)
	if err != nil {
		log.Fatalf("Could not connect to db: %v", err)
	}

	fmt.Println("Succesfully connected to DB")
	return DB
}
