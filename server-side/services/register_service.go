package services

import (
	"context"
	"errors"

	"task-managment/dto"
	"task-managment/models"
	"task-managment/repositories"
	"task-managment/utils"

	"gorm.io/gorm"
)

type RegisterService struct {
	userRepo *repositories.UserRepository
}

func NewRegisterService(userRepo *repositories.UserRepository) *RegisterService {
	return &RegisterService{
		userRepo: userRepo,
	}
}

func (s *RegisterService) Register(
	ctx context.Context,
	req dto.RegisterRequest,
) error {

	// Check whether email already exists
	existingUser, err := s.userRepo.FindByEmail(ctx, req.Email)

	if err != nil && !errors.Is(err, gorm.ErrRecordNotFound) {
		return err
	}

	if existingUser != nil {
		return errors.New("email already registered")
	}

	// Hash password
	hashedPassword, err := utils.HashPassword(req.Password)
	if err != nil {
		return err
	}

	// Create user
	user := models.User{
		Name:     req.Name,
		Email:    req.Email,
		Password: hashedPassword,
	}

	return s.userRepo.Create(ctx, &user)
}