package email

import (
	"fmt"
	"gopkg.in/gomail.v2"
	"wedding-app/config"
)

func SendSpeechNotification(cfg *config.ConfigDB, guestName, message string) error {
	m := gomail.NewMessage()
	m.SetHeader("From", cfg.SMTPEmail)
	m.SetHeader("To", cfg.ToastmasterEmail)
	m.SetHeader("Subject", "New Speech Request - Wedding Form")

	body := fmt.Sprintf("New Speech Request\n\nGuest: %s\nMessage: %s", guestName, message)
	m.SetBody("text/plain", body)

	d := gomail.NewDialer(cfg.SMTPHost, cfg.SMTPPort, cfg.SMTPEmail, cfg.SMTPPassword)

	if err := d.DialAndSend(m); err != nil {
		return err
	}

	return nil
}

func SendSongRequest(cfg *config.ConfigDB, guest, songMessage string) error {
	m := gomail.NewMessage()
	m.SetHeader("From", cfg.SMTPEmail)
	m.SetHeader("To", cfg.UserEmail)
	m.SetHeader("Subject", "Nytt önskemål för sång")

	body := fmt.Sprintf("En ny sång har önskats\n\nGäst: %s\nMeddelande: %s", guest, songMessage)
	m.SetBody("text/plain", body)

	d := gomail.NewDialer(cfg.SMTPHost, cfg.SMTPPort, cfg.SMTPEmail, cfg.SMTPPassword)

	if err := d.DialAndSend(m); err != nil {
		return err
	}
	return nil
}
