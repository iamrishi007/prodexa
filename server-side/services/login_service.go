package services

import (
	"context"
	"errors"

	"task-managment/repositories"
	"task-managment/utils"

	"gorm.io/gorm"
)

type LoginService struct {
	userRepo *repositories.UserRepository
}

func NewLoginService(userRepo *repositories.UserRepository) *LoginService {
	return &LoginService{
		userRepo: userRepo,
	}
}

func (s *LoginService) Login(
	ctx context.Context,
	email string,
	password string,
) (string, error) {

	user, err := s.userRepo.FindByEmail(ctx, email)

	if err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return "", errors.New("invalid email or password")
		}
		return "", err
	}

	// Compare password
	if err := utils.CheckPassword(password, user.Password); err != nil {
		return "", errors.New("invalid email or password")
	}

	// Generate JWT
	token, err := utils.GenerateToken(user.ID)
	if err != nil {
		return "", err
	}

	return token, nil
}