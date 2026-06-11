package config

import (
	"fmt"
	"log"

	"github.com/spf13/viper"
)

type ConfigDB struct {
	DBUsername       string
	DBPassword       string
	DBName           string
	DBHost           string
	DBPort           int
	ServerPort       int
	SMTPHost         string
	SMTPPort         int
	SMTPEmail        string
	SMTPPassword     string
	ToastmasterEmail string
	UserEmail        string
	AdminUsername    string
	AdminPassword    string
}

func LoadConfig() (*ConfigDB, error) {
	viper.SetConfigFile(".env")
	viper.AutomaticEnv()

	if err := viper.ReadInConfig(); err != nil {
		log.Printf("No .env file in directory: %v", err)
	}
	config := &ConfigDB{
		DBUsername:       viper.GetString("DB_USERNAME"),
		DBPassword:       viper.GetString("DB_PASSWORD"),
		DBName:           viper.GetString("DB_NAME"),
		DBHost:           viper.GetString("DB_HOST"),
		DBPort:           viper.GetInt("DB_PORT"),
		SMTPHost:         viper.GetString("SMTP_HOST"),
		SMTPPort:         viper.GetInt("SMTP_PORT"),
		SMTPEmail:        viper.GetString("SMTP_EMAIL"),
		SMTPPassword:     viper.GetString("SMTP_PASSWORD"),
		ToastmasterEmail: viper.GetString("TOASTMASTER_EMAIL"),
		UserEmail:        viper.GetString("USER_EMAIL"),
		AdminUsername:    viper.GetString("ADMIN_USERNAME"),
		AdminPassword:    viper.GetString("ADMIN_PASSWORD"),
	}

	fmt.Printf("LoadConfig returning: port=%d\n", config.DBPort)
	return config, nil
}
