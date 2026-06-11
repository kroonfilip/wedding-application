package handlers

import (
	"errors"

	"strings"
	"wedding-app/internal/models"
)

func validateForm(rsvp models.RsvpResponses) error {
	allergies := strings.TrimSpace(rsvp.Allergies)
	dietRequirements := strings.TrimSpace(rsvp.DietRequirements)

	if allergies != "" && !isValidInput(allergies) {
		return errors.New("input field for allergies contain invalid characters")
	}
	if dietRequirements != "" && !isValidInput(dietRequirements) {
		return errors.New("input field for diet requirements contain invalid characters")
	}
	return nil
}

func validateEmailMessage(speech models.Speeches) error {
	message := strings.TrimSpace(speech.Message)

	if message != "" && !isValidSpeechMessage(message) {
		return errors.New("input for email contains invalid characters")
	}
	return nil
}

func isValidInput(text string) bool {
	//matched, _ := regexp.MatchString(`^[\p{L}\p{N}\s\-,.'()!?]+$`, text)

	return len(text) <= 500

}

func isValidSpeechMessage(text string) bool {
	//matched, _ := regexp.MatchString(`^[\p{L}\p{N}\s\-,.'()!?]+$`, text)
	return len(text) <= 1500

}
